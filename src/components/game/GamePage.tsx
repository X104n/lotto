'use client';

import { useState } from 'react';
import { APIData, type FetchProgress } from '../../getAPIData';
import type { DrawResult } from '../../types/lotto';

export type Interval = '1m' | '3m' | '6m' | '1y' | '3y' | '5y' | '10y' | '20y' | 'custom';

const intervals: { value: Interval; label: string }[] = [
  { value: '1m', label: '1 mnd' },
  { value: '3m', label: '3 mnd' },
  { value: '6m', label: '6 mnd' },
  { value: '1y', label: '1 år' },
  { value: '3y', label: '3 år' },
  { value: '5y', label: '5 år' },
  { value: '10y', label: '10 år' },
  { value: '20y', label: '20 år' },
  { value: 'custom', label: 'Egendefinert' },
];

function getDateRange(interval: Interval): { from: string; to: string } {
  const to = new Date();
  const from = new Date();

  if (interval === '1m') from.setMonth(from.getMonth() - 1);
  else if (interval === '3m') from.setMonth(from.getMonth() - 3);
  else if (interval === '6m') from.setMonth(from.getMonth() - 6);
  else if (interval === '1y') from.setFullYear(from.getFullYear() - 1);
  else if (interval === '3y') from.setFullYear(from.getFullYear() - 3);
  else if (interval === '5y') from.setFullYear(from.getFullYear() - 5);
  else if (interval === '10y') from.setFullYear(from.getFullYear() - 10);
  else if (interval === '20y') from.setFullYear(from.getFullYear() - 20);

  return {
    from: from.toISOString().split('T')[0],
    to: to.toISOString().split('T')[0],
  };
}

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day}.${month}.${year}`;
}

function periodLabel(data: DrawResult[]): string {
  const dates = data.map((d) => d.drawDate).sort();
  return `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;
}

export interface GamePageProps {
  /** API path segment, e.g. 'lotto', 'vikinglotto', 'eurojackpot all' */
  gameId: string;
  /** Theme class on the root div, e.g. 'theme-lotto' */
  theme: string;
  /** Page heading, e.g. 'Lotto 🎰' */
  title: string;
  /** Intro paragraphs shown in the header card */
  intro: string[];
  /** Unique id prefix for the custom-date form fields */
  fieldPrefix: string;
  Dashboard: React.ComponentType<{ data: DrawResult[] }>;
  /** Optional extra section rendered below the dashboard when data is loaded,
   *  receiving the same draws and a period label */
  ExtraSection?: React.ComponentType<{ data: DrawResult[]; periodLabel: string }>;
}

const GamePage = ({ gameId, theme, title, intro, fieldPrefix, Dashboard, ExtraSection }: GamePageProps) => {
  const [activeInterval, setActiveInterval] = useState<Interval | null>(null);
  const [progress, setProgress] = useState<FetchProgress | null>(null);
  const [data, setData] = useState<DrawResult[] | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');

  async function fetch(from: string, to: string) {
    setData(undefined);
    setProgress(null);
    setError(null);
    try {
      const result = await APIData(gameId, from, to, setProgress);
      setData(result as DrawResult[]);
    } catch (err) {
      console.error(`Failed to fetch ${gameId} data:`, err);
      setError('Kunne ikke hente data fra Norsk Tipping. Sjekk internettforbindelsen og prøv igjen.');
    } finally {
      setProgress(null);
    }
  }

  async function handleIntervalClick(interval: Interval) {
    setActiveInterval(interval);
    if (interval === 'custom') return;
    const { from, to } = getDateRange(interval);
    await fetch(from, to);
  }

  async function handleCustomSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customFrom || !customTo) return;
    await fetch(customFrom, customTo);
  }

  const loading = progress !== null;

  return (
    <div className={theme}>
      <div className="card">
        <h1>{title}</h1>
        {intro.map((text) => (
          <p key={text.slice(0, 30)}>{text}</p>
        ))}
        <p style={{ margin: 0 }}>
          Velg en tidsperiode nedenfor for å se trekningstall, premiestatistikk og vinneroversikt.
        </p>
      </div>

      <div className="tab-bar">
        {intervals.map(({ value, label }) => (
          <button
            key={value}
            className={`btn-tab${activeInterval === value ? ' active' : ''}`}
            onClick={() => handleIntervalClick(value)}
            disabled={loading}
          >
            {label}
          </button>
        ))}
      </div>

      {activeInterval === 'custom' && !loading && (
        <div className="card">
          <form onSubmit={handleCustomSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor={`${fieldPrefix}From`}>Fra dato</label>
                <input
                  id={`${fieldPrefix}From`}
                  type="date"
                  value={customFrom}
                  max={customTo || undefined}
                  onChange={(e) => setCustomFrom(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor={`${fieldPrefix}To`}>Til dato</label>
                <input
                  id={`${fieldPrefix}To`}
                  type="date"
                  value={customTo}
                  min={customFrom || undefined}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCustomTo(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Vis statistikk
              </button>
            </div>
          </form>
        </div>
      )}

      {error && !loading && (
        <div className="card error-banner" role="alert">
          ⚠️ {error}
        </div>
      )}

      {loading && progress && (
        <div className="card">
          <div className="fetch-progress">
            <div className="fetch-progress-header">
              <span className="fetch-progress-label">Henter trekningstall...</span>
              <span className="fetch-progress-count">
                {progress.current} av {progress.total}
              </span>
            </div>
            <div className="fetch-progress-bar-track">
              <div
                className="fetch-progress-bar-fill"
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              />
            </div>
            <div className="fetch-progress-dates">
              {formatDate(progress.from)} &rarr; {formatDate(progress.to)}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && data && data.length > 0 && (
        <>
          <Dashboard data={data} />
          {ExtraSection && <ExtraSection data={data} periodLabel={periodLabel(data)} />}
        </>
      )}

      {!loading && !data && !error && activeInterval !== 'custom' && (
        <div className="card">
          <p style={{ color: 'var(--text-muted)' }}>Velg en periode ovenfor for å laste inn statistikk.</p>
        </div>
      )}
    </div>
  );
};

export default GamePage;
