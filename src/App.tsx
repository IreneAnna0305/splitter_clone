import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type FuelType = 'petrol' | 'diesel' | 'custom'
type RoundMode = 'none' | '1' | '5' | '10'

const DEFAULT_PRICES: Record<'petrol' | 'diesel', number> = {
  petrol: 107.4,
  diesel: 94.2,
}

const roundModes: Array<{ value: RoundMode; label: string }> = [
  { value: 'none', label: 'No rounding' },
  { value: '1', label: 'Round to Rs 1' },
  { value: '5', label: 'Round to Rs 5' },
  { value: '10', label: 'Round to Rs 10' },
]

function toNumber(input: string): number {
  const trimmed = input.trim()
  if (!trimmed) return 0
  return Number(trimmed)
}

function formatAmount(value: number): string {
  return `Rs ${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}

function applyRounding(value: number, mode: RoundMode): number {
  if (mode === 'none') return value
  const base = Number(mode)
  return Math.round(value / base) * base
}

function App() {
  const [distance, setDistance] = useState('120')
  const [mileage, setMileage] = useState('40')
  const [people, setPeople] = useState('3')
  const [fuelType, setFuelType] = useState<FuelType>('custom')
  const [fuelPrice, setFuelPrice] = useState('103')
  const [includeOwner, setIncludeOwner] = useState(false)
  const [roundMode, setRoundMode] = useState<RoundMode>('1')
  const [calculated, setCalculated] = useState(false)
  const [copyFeedback, setCopyFeedback] = useState('')
  const [error, setError] = useState('')

  const numericDistance = toNumber(distance)
  const numericMileage = toNumber(mileage)
  const numericPeople = Math.floor(toNumber(people))
  const numericFuelPrice = toNumber(fuelPrice)

  const payerCount = useMemo(() => {
    if (includeOwner) return numericPeople
    return Math.max(1, numericPeople - 1)
  }, [includeOwner, numericPeople])

  const calculatedResult = useMemo(() => {
    if (numericDistance <= 0 || numericMileage <= 0 || numericFuelPrice <= 0 || numericPeople < 1) {
      return null
    }

    const fuelNeeded = numericDistance / numericMileage
    const totalCost = fuelNeeded * numericFuelPrice
    const perPerson = applyRounding(totalCost / payerCount, roundMode)
    return { fuelNeeded, totalCost, perPerson }
  }, [numericDistance, numericMileage, numericFuelPrice, numericPeople, payerCount, roundMode])

  const handleFuelTypeChange = (type: FuelType) => {
    setFuelType(type)
    if (type === 'petrol') setFuelPrice(String(DEFAULT_PRICES.petrol))
    if (type === 'diesel') setFuelPrice(String(DEFAULT_PRICES.diesel))
  }

  const handleCalculate = (event: FormEvent) => {
    event.preventDefault()
    if (numericDistance <= 0 || numericMileage <= 0 || numericFuelPrice <= 0 || numericPeople < 1) {
      setError('Enter valid values. Distance, mileage, fuel price must be > 0 and people must be >= 1.')
      setCalculated(false)
      return
    }
    setError('')
    setCalculated(true)
  }

  const handleReset = () => {
    setDistance('120')
    setMileage('40')
    setPeople('3')
    setFuelType('custom')
    setFuelPrice('103')
    setIncludeOwner(false)
    setRoundMode('1')
    setCalculated(false)
    setError('')
    setCopyFeedback('')
  }

  const summaryText = useMemo(() => {
    if (!calculated || !calculatedResult) return ''
    const splitLine = includeOwner
      ? `${payerCount} people paying including owner`
      : `${payerCount} people paying (owner excluded)`

    return [
      'TRIP COST SPLIT',
      '---------------',
      `Total Cost: ${formatAmount(calculatedResult.totalCost)}`,
      `Distance: ${numericDistance} km`,
      `Mileage: ${numericMileage} km/l`,
      `Fuel Price: ${formatAmount(numericFuelPrice)}/l`,
      `People: ${numericPeople}`,
      '',
      'SPLIT:',
      `Each person pays: ${formatAmount(calculatedResult.perPerson)}`,
      `(${splitLine})`,
    ].join('\n')
  }, [
    calculated,
    calculatedResult,
    includeOwner,
    numericDistance,
    numericFuelPrice,
    numericMileage,
    numericPeople,
    payerCount,
  ])

  const copySummary = async () => {
    if (!summaryText) return
    await navigator.clipboard.writeText(summaryText)
    setCopyFeedback('Copied')
    window.setTimeout(() => setCopyFeedback(''), 1800)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">SPLITTER</div>
      </header>
      <main className="main-grid">
        <section className="intro">
          <h1>TRIP FUEL SPLIT CALCULATOR</h1>
          <p className="accent">SPLIT FUEL FAIRLY</p>
          <div className="steps">
            <article>
              <span>01</span>
              <div>
                <h2>ENTER TRIP DETAILS</h2>
                <p>Distance, mileage, fuel price and people.</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h2>SET RULES</h2>
                <p>Include owner and choose rounding.</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h2>SHARE COST</h2>
                <p>Copy and send in chat.</p>
              </div>
            </article>
          </div>
        </section>

        <form className="calculator-card" onSubmit={handleCalculate}>
          <div className="section-label">TRIP DETAILS</div>
          <div className="field-grid">
            <label>
              DISTANCE (KM)
              <input
                type="number"
                min="0"
                step="any"
                value={distance}
                onChange={(event) => setDistance(event.target.value)}
              />
            </label>
            <label>
              MILEAGE (KM/L)
              <input
                type="number"
                min="0"
                step="any"
                value={mileage}
                onChange={(event) => setMileage(event.target.value)}
              />
            </label>
            <label>
              FUEL PRICE
              <div className="fuel-type-row">
                <button type="button" className={fuelType === 'petrol' ? 'active' : ''} onClick={() => handleFuelTypeChange('petrol')}>
                  PETROL
                </button>
                <button type="button" className={fuelType === 'diesel' ? 'active' : ''} onClick={() => handleFuelTypeChange('diesel')}>
                  DIESEL
                </button>
                <button type="button" className={fuelType === 'custom' ? 'active' : ''} onClick={() => handleFuelTypeChange('custom')}>
                  CUSTOM
                </button>
              </div>
              <input
                type="number"
                min="0"
                step="any"
                value={fuelPrice}
                onChange={(event) => {
                  setFuelType('custom')
                  setFuelPrice(event.target.value)
                }}
              />
            </label>
            <label>
              PEOPLE IN VEHICLE
              <input type="number" min="1" step="1" value={people} onChange={(event) => setPeople(event.target.value)} />
            </label>
          </div>

          <div className="section-label">CONFIGURATION</div>
          <div className="config-row">
            <label className="checkbox-line">
              <input type="checkbox" checked={includeOwner} onChange={(event) => setIncludeOwner(event.target.checked)} />
              INCLUDE OWNER
            </label>
            <label>
              <select value={roundMode} onChange={(event) => setRoundMode(event.target.value as RoundMode)}>
                {roundModes.map((mode) => (
                  <option value={mode.value} key={mode.value}>
                    {mode.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button className="calculate-btn" type="submit">
            CALCULATE SPLIT
          </button>
          <button className="reset-btn" type="button" onClick={handleReset}>
            RESET
          </button>

          {error && <p className="error-text">{error}</p>}

          <section className="results" aria-live="polite">
            <div className="totals">
              <div>
                <p>TOTAL FUEL COST</p>
                <strong>{calculated && calculatedResult ? formatAmount(calculatedResult.totalCost) : 'Rs 0'}</strong>
              </div>
              <div className="pay-highlight">
                <p>EACH PERSON PAYS</p>
                <strong>{calculated && calculatedResult ? formatAmount(calculatedResult.perPerson) : 'Rs 0'}</strong>
              </div>
            </div>
            <div className="summary-box">
              <div>
                <p>Distance: {numericDistance || 0} km</p>
                <p>Fuel: {formatAmount(numericFuelPrice || 0)}/l</p>
              </div>
              <div>
                <p>Mileage: {numericMileage || 0} km/l</p>
                <p>People: {numericPeople || 0}</p>
              </div>
              <p className="split-note">
                {includeOwner ? `${payerCount} people splitting (owner included)` : `${payerCount} people splitting (owner excluded)`}
              </p>
            </div>
            <button type="button" className="copy-btn" onClick={copySummary} disabled={!summaryText}>
              COPY SUMMARY {copyFeedback && <span>{copyFeedback}</span>}
            </button>
          </section>
        </form>
      </main>
      <footer className="footer-note">Built for fair trip splits.</footer>
    </div>
  )
}

export default App
