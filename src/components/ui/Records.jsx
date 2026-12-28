/** Dated entries: when on the leading side, what on the shared 8-column axis. */
export function Records({ children }) {
  return (
    <ol className="container-wide pb-20 lg:pb-28">{children}</ol>
  );
}

export function Record({ when, children }) {
  return (
    <li className="split border-t border-line py-8 lg:py-10">
      <div className="font-display text-lg text-muted">{when}</div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}
