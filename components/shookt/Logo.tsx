// Shookt's logo. The first o is you, the second is the quake, and its ripple makes you wobble.
export default function Logo() {
  return (
    <span className="sk-logo" role="img" aria-label="Shookt">
      <span aria-hidden="true">Sh</span>
      <svg viewBox="-27 -27 54 54" aria-hidden="true"><g className="sk-you"><circle r="20" fill="none" stroke="currentColor" strokeWidth="13" /><circle r="7" fill="var(--sk-you)" /></g></svg>
      <svg className="sk-quake" viewBox="-27 -27 54 54" aria-hidden="true">
        <circle className="sk-ripple" r="78" /><circle className="sk-ripple" r="78" />
        <circle r="20" fill="none" stroke="currentColor" strokeWidth="13" /><circle r="7" fill="currentColor" />
      </svg>
      <span aria-hidden="true">kt</span>
    </span>
  );
}
