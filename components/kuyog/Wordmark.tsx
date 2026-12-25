// The Kuyog logo. Its parts are separate so the opening screen can slide them into place.
export default function Wordmark({ id, label }: { id: string; label?: string }) {
  return (
    <svg className="kg-mark" viewBox="0 40 566 208" role={label && "img"} aria-label={label} aria-hidden={label ? undefined : true}>
      <clipPath id={id}><rect x="-2" y="100" width="130" height="100" /></clipPath>
      <g className="kg-word">
        <g className="kg-kuy">
          <path d="M13.5 40V200M138 100V150a36.5 36.5 0 0 0 73 0V100M253 100V150a36.5 36.5 0 0 0 73 0" />
          <path clipPath={`url(#${id})`} d="M108 82L15 168M55 131L111 214" />
        </g>
        <circle cx="404" cy="150" r="36.5" /><circle cx="516" cy="150" r="36.5" />
        <path d="M326 100V186a48 48 0 0 0 48 48H490" />
        <path className="kg-arm" d="M440 234H504.5a48 48 0 0 0 48-48V100" />
      </g>
    </svg>
  );
}
