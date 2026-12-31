import { useState, type FormEvent } from 'react';
import { monthNames, publishedMoments, type Moment } from './archive';

const stop = new Set('what when where which who how why did does was were the a an in on of to and his he you your ranjith do is it for with about 2026'.split(' '));
function search(question: string) {
  const words = question.toLowerCase().match(/[a-z0-9]+/g)?.filter((w) => w.length > 1 && !stop.has(w)) ?? [];
  return publishedMoments.filter((m) => {
    const text = `${m.title} ${m.story} ${m.month ? monthNames[m.month - 1] : ''}`.toLowerCase();
    return words.some((w) => text.includes(w));
  });
}

const examples = ['What did Ranjith start in December?', 'Which month was busiest on GitHub?'];

export default function Ask() {
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState('');
  const [found, setFound] = useState<Moment[] | null>(null);

  async function ask(q: string) {
    if (!q.trim() || busy) return;
    setQuestion(q); setBusy(true); setAnswer(''); setFound(null);
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: q }) });
      if (!res.ok) throw new Error();
      setAnswer((await res.json()).answer);
    } catch {
      setFound(search(q));
    }
    setBusy(false);
  }

  return (
    <section className="ask">
      <h2>Ask my year a question</h2>
      <p>Gemini answers using only what is in this archive.</p>
      <form onSubmit={(e: FormEvent) => { e.preventDefault(); ask(question); }}>
        <label htmlFor="q">Your question</label>
        <div className="row">
          <input id="q" value={question} maxLength={200} onChange={(e) => setQuestion(e.target.value)} />
          <button disabled={busy}>{busy ? 'Asking' : 'Ask'}</button>
        </div>
      </form>
      <div className="examples">
        {examples.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}
      </div>
      <div aria-live="polite">
        {answer && <p className="answer">{answer}</p>}
        {found && (
          <div className="answer">
            <p>{found.length ? 'Gemini is not available right now. These moments match your words:' : 'Gemini is not available right now, and no moment matches your words. Try "portfolio" or "YouTube".'}</p>
            <ul>{found.map((m) => <li key={m.title}><strong>{m.title}.</strong> {m.story}</li>)}</ul>
          </div>
        )}
      </div>
    </section>
  );
}
