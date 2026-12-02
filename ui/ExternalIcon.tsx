/** Marks a link that leaves the site in a new tab. Sits inside the link, after its text. */
export function ExternalIcon() {
  return (
    <span data-vb="external-icon" className="vb-external-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 inline-block size-[0.8em] align-baseline" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </span>
  );
}
