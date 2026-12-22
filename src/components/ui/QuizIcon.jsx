const paths = {
  charge: "M22 11v2 M4 7h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z M5.5 10v4",
  "one-thing": "M21 12a9 9 0 1 1-9-9 M12 7v5l3 2 M16 3h5v5 M21 3l-5 5",
  bedtime: "M20 14a9 9 0 0 1-10-11 9 9 0 1 0 10 11Z M17 3v6 M14 6h6",
  boredom: "M5 3h14M5 21h14M7 3v4c0 3 10 7 10 10v4 M17 3v4c0 3-10 7-10 10v4 M10 18h4",
  conversation: "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-6 4v-4a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2Z M7 9h10M7 12h6",
  postpone: "M7 2v4M17 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M8 15h8m-3-3 3 3-3 3",
  "cut-down": "M21 12a9 9 0 1 1-3-6.7L21 8 M21 3v5h-5 M9 12l2 2 4-4",
  mood: "M12 21 3.5 12.5a5.6 5.6 0 1 1 8.5-7 5.6 5.6 0 1 1 8.5 7Z",
  hours: "M12 3a9 9 0 1 1-9 9M12 3v9l6 5M4 8h.1M7 4h.1",
  master: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16 8l-2 6-6 2 2-6Z",
  autopilot: "M2 10 22 2l-8 20-3-9-9-3ZM11 13 22 2",
  feed: "M20 17a10 10 0 1 0-16-1c4 7 15 5 15-4 0-8-12-9-12-1 0 6 8 6 8 1 0-3-4-3-4 0",
};

export function QuizIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-12 rounded-2xl bg-accent/10 p-2.5 text-accent2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
