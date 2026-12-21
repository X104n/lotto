'use client';

import { useState } from 'react';
import type { DrawResult } from '../../types/lotto';
import { countMainNumbers } from './chart';

type Preference = 'high' | 'low';

const MAX_ROWS = 10;
const NUMBERS_PER_ROW = 7;
const NUMBER_POOL = 12; // candidate pool size to draw rows from

interface Props {
  /** Draws loaded by GamePage for the user-chosen interval */
  data: DrawResult[];
  /** Label describing the period, e.g. '12.12.2025 – 12.12.2026' */
  periodLabel: string;
}

/** Random 7 of 1–34 from the full range, used to fill out rows for variety. */
function randomRow(exclude: Set<string>): number[] {
  for (let attempt = 0; attempt < 50; attempt++) {
    const numbers = new Set<number>();
    while (numbers.size < NUMBERS_PER_ROW) {
      numbers.add(1 + Math.floor(Math.random() * 34));
    }
    const row = Array.from(numbers).sort((a, b) => a - b);
    const key = row.join(',');
    if (!exclude.has(key)) return row;
  }
  return [1, 2, 3, 4, 5, 6, 7];
}

function generateRows(counts: number[], preference: Preference, rows: number): number[][] {
  // Rank 1–34 by drawn frequency (main numbers only)
  const ranked = counts
    .map((count, index) => ({ number: index + 1, count }))
    .sort((a, b) => (preference === 'high' ? b.count - a.count : a.count - b.count));

  const pool = ranked.slice(0, NUMBER_POOL).map((r) => r.number);
  const result: number[][] = [];
  const seen = new Set<string>();

  for (let i = 0; i < rows; i++) {
    // Half the rows lean fully on the statistical pool, half mix in
    // random numbers so the rows on a kupong aren't near-identical.
    let row: number[] = [];
    for (let attempt = 0; attempt < 50; attempt++) {
      const numbers = new Set<number>();
      if (i % 2 === 0) {
        while (numbers.size < NUMBERS_PER_ROW) {
          numbers.add(pool[Math.floor(Math.random() * pool.length)]);
        }
      } else {
        // 4 from the pool + 3 fully random
        while (numbers.size < 4) numbers.add(pool[Math.floor(Math.random() * pool.length)]);
        while (numbers.size < NUMBERS_PER_ROW) numbers.add(1 + Math.floor(Math.random() * 34));
      }
      row = Array.from(numbers).sort((a, b) => a - b);
      if (!seen.has(row.join(','))) break;
    }
    seen.add(row.join(','));
    result.push(row);
  }

  // Deduplicate guard against pathological attempts
  while (result.some((r, i) => result.findIndex((o) => o.join(',') === r.join(',')) !== i)) {
    const dupIndex = result.findIndex(
      (r, i) => result.findIndex((o) => o.join(',') === r.join(',')) !== i,
    );
    result[dupIndex] = randomRow(seen);
    seen.add(result[dupIndex].join(','));
  }

  return result;
}

const Tallgenerator = ({ data, periodLabel }: Props) => {
  const [preference, setPreference] = useState<Preference>('high');
  const [rows, setRows] = useState(1);
  const [generated, setGenerated] = useState<number[][] | null>(null);

  function handleGenerate() {
    if (data.length === 0) return;
    const counts = countMainNumbers(data);
    setGenerated(generateRows(counts, preference, rows));
  }

  return (
    <div className="card">
      <h2 className="section-title">Tallgenerator 🎲</h2>
      <p>
        Generer rekker basert på tallfrekvensene fra den valgte perioden ({periodLabel}). Hvert
        lotto-spill gir 10 innsendte rekker, så du kan generere opptil {MAX_ROWS} rekker for én
        komplett rekkefølge.
      </p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="tallgeneratorPref">Tallpreferanse</label>
          <select
            id="tallgeneratorPref"
            className="tallgenerator-select"
            value={preference}
            onChange={(e) => setPreference(e.target.value as Preference)}
          >
            <option value="high">Statistisk hyppigst trukket tall</option>
            <option value="low">Statistisk sjeldnest trukket tall</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="tallgeneratorRows">Antall rekker ({rows})</label>
          <input
            id="tallgeneratorRows"
            className="tallgenerator-slider"
            type="range"
            min={1}
            max={MAX_ROWS}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
          />
        </div>
        <button type="button" className="btn btn-primary" onClick={handleGenerate}>
          Generer rekker
        </button>
      </div>

      {generated && (
        <div className="generated-rows">
          <p className="generated-rows-period" style={{ color: 'var(--text-muted)' }}>
            Basert på trekninger {periodLabel} · {preference === 'high' ? 'hyppigst' : 'sjeldnest'} trukket tall
          </p>
          <div className="generated-rows-grid">
            {generated.map((row, i) => (
              <div className="generated-row" key={row.join(',')}>
                <span className="generated-row-label">Rekke {i + 1}</span>
                {row.map((n) => (
                  <span className="lotto-ball" key={n}>{n}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tallgenerator;
