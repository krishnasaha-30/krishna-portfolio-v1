const rings = [
  { className: "size-[720px] -right-72 top-20 animate-spin-slow", dot: true },
  {
    className: "size-[500px] -right-44 top-48 border-dashed animate-spin-rev",
    dot: false,
  },
  { className: "size-[640px] -left-80 bottom-10 animate-spin-slow", dot: true },
];

const snippets = [
  {
    className: "left-[2%] top-[38%]",
    code: 'GET /api/projects\n200 OK\n{ "stack": "full" }',
  },
  {
    className: "right-[2%] top-[62%] [animation-delay:-3s]",
    code: "const app = express();\napp.use(cors());\napp.listen(5000);",
  },
  {
    className: "left-[2%] top-[80%] [animation-delay:-6s]",
    code: "await db\n  .collection('books')\n  .find();",
  },
];

export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
    >
      <div className="bg-grid absolute inset-0 animate-grid" />
      <div className="absolute inset-x-0 h-0.5 animate-scan bg-accent/40 shadow-[0_0_28px_8px_rgba(165,139,255,0.22)]" />

      {rings.map((ring) => (
        <div
          key={ring.className}
          className={`absolute rounded-full border border-line-strong ${ring.className}`}
        >
          {ring.dot && (
            <i className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-pink shadow-[0_0_18px_4px_rgba(255,95,162,0.5)]" />
          )}
        </div>
      ))}

      {snippets.map((snippet) => (
        <pre
          key={snippet.code}
          className={`absolute hidden animate-float font-mono text-xs leading-[1.9] text-[#2a2150] lg:block ${snippet.className}`}
        >
          {snippet.code}
        </pre>
      ))}
    </div>
  );
}
