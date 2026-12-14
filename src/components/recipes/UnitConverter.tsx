import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Unit {
  id: string;
  label: string;
  type: 'volume' | 'weight';
  factor: number;
}

const units: Unit[] = [
  { id: 'ml', label: 'Millilitres (ml)', type: 'volume', factor: 1 },
  { id: 'l', label: 'Litres (l)', type: 'volume', factor: 1000 },
  { id: 'tsp', label: 'Teaspoons (tsp)', type: 'volume', factor: 5 },
  { id: 'tbsp', label: 'Tablespoons (tbsp)', type: 'volume', factor: 15 },
  { id: 'cup', label: 'Cups', type: 'volume', factor: 240 },
  { id: 'g', label: 'Grams (g)', type: 'weight', factor: 1 },
  { id: 'kg', label: 'Kilograms (kg)', type: 'weight', factor: 1000 },
];

const densities = [
  { id: 'water', label: 'Water / milk', gramsPerMl: 1.0 },
  { id: 'flour', label: 'Wheat flour (atta)', gramsPerMl: 0.5 },
  { id: 'sugar', label: 'Granulated sugar', gramsPerMl: 0.85 },
  { id: 'ghee', label: 'Ghee / oil', gramsPerMl: 0.91 },
  { id: 'rice', label: 'Raw basmati rice', gramsPerMl: 0.85 },
  { id: 'dal', label: 'Lentils', gramsPerMl: 0.85 },
];

export function UnitConverter() {
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState('cup');
  const [to, setTo] = useState('g');
  const [densityId, setDensityId] = useState('flour');

  const fromUnit = units.find((unit) => unit.id === from)!;
  const toUnit = units.find((unit) => unit.id === to)!;
  const density = densities.find((item) => item.id === densityId)!;
  const numeric = Number(value);
  const crossType = fromUnit.type !== toUnit.type;

  const result = useMemo(() => {
    if (!Number.isFinite(numeric) || numeric < 0) return null;
    if (!crossType) {
      return (numeric * fromUnit.factor) / toUnit.factor;
    }
    // Volume -> weight: ml x density(g/ml) = grams.
    if (fromUnit.type === 'volume') {
      const ml = numeric * fromUnit.factor;
      return (ml * density.gramsPerMl) / toUnit.factor;
    }
    // Weight -> volume: grams / density = ml.
    const grams = numeric * fromUnit.factor;
    return (grams / density.gramsPerMl) / toUnit.factor;
  }, [numeric, fromUnit, toUnit, crossType, density]);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="unit-converter">
      <div className="unit-converter__head">
        <p className="eyebrow">Kitchen maths</p>
        <h2 className="section-title">Unit converter</h2>
      </div>

      <div className="unit-converter__row">
        <div className="field">
          <label className="field-label" htmlFor="convert-value">
            Amount
          </label>
          <input
            id="convert-value"
            type="number"
            min={0}
            step="any"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            inputMode="decimal"
          />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="convert-from">
            From
          </label>
          <select id="convert-from" value={from} onChange={(event) => setFrom(event.target.value)}>
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="unit-converter__swap" onClick={swap} aria-label="Swap units">
          <ArrowRight size={17} />
        </button>
        <div className="field">
          <label className="field-label" htmlFor="convert-to">
            To
          </label>
          <select id="convert-to" value={to} onChange={(event) => setTo(event.target.value)}>
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {crossType && (
        <div className="field unit-converter__density">
          <label className="field-label" htmlFor="convert-density">
            Ingredient (for density)
          </label>
          <select id="convert-density" value={densityId} onChange={(event) => setDensityId(event.target.value)}>
            {densities.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} · {item.gramsPerMl} g/ml
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="unit-converter__result" aria-live="polite">
        <span className="unit-converter__result-value">
          {result === null ? '—' : Math.round(result * 100) / 100}
        </span>
        <span>{toUnit.label}</span>
      </div>

      <div className="unit-converter__assumptions">
        <p className="eyebrow">Assumptions used</p>
        <ul>
          <li>1 cup = 240 ml, 1 tbsp = 15 ml, 1 tsp = 5 ml.</li>
          <li>1 kg = 1000 g, 1 litre = 1000 ml.</li>
          {crossType ? (
            <li>
              Volume and weight are only linked using the selected density for {density.label.toLowerCase()} (
              {density.gramsPerMl} g/ml). A cup of flour and a cup of ghee do not weigh the same, so this assumption
              matters.
            </li>
          ) : (
            <li>Same-type conversions are exact under these definitions; no ingredient density is needed.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
