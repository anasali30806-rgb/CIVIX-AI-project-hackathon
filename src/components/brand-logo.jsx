export function BrandLogo({ className = "" }) {
  return (
    <span className={`brand-wordmark ${className}`}>
      <img className="brand-wordmark__icon" src="/favicon.png" alt="" />
      <span className="brand-wordmark__copy">
        <strong>CIVIX AI</strong>
        <small>Karachi Smart City Intelligence Platform</small>
      </span>
    </span>
  );
}

export function BrandIcon({ className = "" }) {
  return <img className={`brand-icon ${className}`} src="/favicon.png" alt="" />;
}
