import { useState } from 'react';
import Ask from './Ask';
import { activeDays, contributionsIn, githubDays, moments, monthNames, publishedMoments, totalContributions, type Moment } from './archive';

const showDrafts = import.meta.env.DEV || import.meta.env.MODE === 'draft';
const visible = showDrafts ? moments : publishedMoments;
const undated = visible.filter((m) => !m.month);
const inMonth = (month: number) => visible.filter((m) => m.month === month);

function Month({ month, selected, onSelect }: { month: number; selected: boolean; onSelect: () => void }) {
  const days = new Date(2026, month, 0).getDate();
  const offset = (new Date(2026, month - 1, 1).getDay() + 6) % 7; // weeks start on Monday
  const stories = inMonth(month).length;
  const count = contributionsIn(month);
  return (
    <button
      className={`month${stories ? ' has-story' : ''}`}
      aria-pressed={selected}
      aria-label={`${monthNames[month - 1]}: ${count} GitHub contributions, ${stories} moments`}
      onClick={onSelect}
    >
      <span className="month-name">{monthNames[month - 1].slice(0, 3)}</span>
      <span className="days" aria-hidden="true">
        {Array.from({ length: days }, (_, i) => {
          const n = githubDays[`2026-${String(month).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`] ?? 0;
          return <i key={i} data-level={n > 3 ? 3 : n > 1 ? 2 : n} style={i ? undefined : { gridColumnStart: offset + 1 }} />;
        })}
      </span>
    </button>
  );
}

function Story({ m }: { m: Moment }) {
  return (
    <li className="story">
      <h3>{m.title}{m.draft && <span className="draft">Draft</span>}</h3>
      <p>{m.story}</p>
    </li>
  );
}

export default function App() {
  const [month, setMonth] = useState(12);
  const stories = inMonth(month);
  const count = contributionsIn(month);
  return (
    <main>
      <header>
        <h1>GitHub counted {activeDays} days of my 2026. I was here for the other {365 - activeDays} too.</h1>
        <p>I'm Ranjith Kumar Bandi, a full stack developer in Hyderabad. This archive keeps the parts of my year that a contribution graph can't show.</p>
      </header>

      <section aria-label="My 2026 by month">
        <div className="year">
          {monthNames.map((_, i) => <Month key={i} month={i + 1} selected={month === i + 1} onSelect={() => setMonth(i + 1)} />)}
        </div>
        <ul className="key">
          <li><i data-level="2" /> A day GitHub counted ({totalContributions} contributions in all)</li>
          <li><i className="marigold" /> A month with a story</li>
        </ul>
      </section>

      <section className="open" aria-live="polite">
        <div>
          <h2>{monthNames[month - 1]}</h2>
          <p>{count === 0 ? 'GitHub saw nothing.' : `GitHub saw ${count} contribution${count === 1 ? '' : 's'}.`}</p>
        </div>
        {stories.length ? <ul>{stories.map((m) => <Story key={m.title} m={m} />)}</ul>
          : <p className="empty">I haven't written about this month yet.</p>}
      </section>

      {undated.length > 0 && (
        <section className="open">
          <div><h2>No single month</h2></div>
          <ul>{undated.map((m) => <Story key={m.title} m={m} />)}</ul>
        </section>
      )}

      <Ask />
      <footer>
        <a href="https://github.com/RanjithBandi443">GitHub</a> <a href="https://dev.to/ranjith_bandi">DEV</a>
      </footer>
    </main>
  );
}
