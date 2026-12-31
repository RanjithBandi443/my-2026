// Everything the site knows about my 2026 lives in this file.

// Public GitHub contributions for RanjithBandi443, read on 31 December 2026.
export const githubDays: Record<string, number> = {
  '2026-05-31': 1, '2026-06-06': 1, '2026-08-14': 1, '2026-08-15': 1, '2026-08-18': 1,
  '2026-08-20': 1, '2026-08-23': 1, '2026-12-14': 1, '2026-12-23': 5, '2026-12-24': 1,
  '2026-12-25': 3, '2026-12-26': 6, '2026-12-27': 1,
};

export type Moment = {
  title: string;
  story: string;
  month: number | null; // 1-12, or null if not decided yet
  day?: number;
  draft?: boolean; // drafts show in dev and never in the production build
};

export const moments: Moment[] = [
  {
    title: 'Helped build a RAG chatbot',
    story:
      'I was part of a team that built a chatbot for coaches on a training platform. They ask a question and it finds the participant information.',
    month: null,
  },
  {
    title: 'Started my portfolio site',
    story: 'I began building a cinematic portfolio site, so people who search for me find my work.',
    month: 12,
  },
  {
    title: 'Started a YouTube channel',
    story: 'I created BehindTheGame, a channel to explain AI and software in English.',
    month: 12,
  },
  {
    title: 'Wrote down 30 system design concepts',
    story: 'The list runs from client-server basics to idempotency. My plan is to use them in one real project.',
    month: 12,
  },
  { title: 'Joined DEV', story: 'I opened my DEV account. A week later, I started this archive.', month: 12, day: 23 },
];

export const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

export const activeDays = Object.keys(githubDays).length;
export const totalContributions = Object.values(githubDays).reduce((a, b) => a + b, 0);

export function contributionsIn(month: number) {
  const key = `2026-${String(month).padStart(2, '0')}`;
  return Object.entries(githubDays).filter(([d]) => d.startsWith(key)).reduce((n, [, c]) => n + c, 0);
}

export const publishedMoments = moments.filter((m) => !m.draft);
