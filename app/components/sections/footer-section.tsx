export function FooterSection() {
  return (
    <footer className="site-end">
      <div className="site-end-inner">
        <a className="footer-logo" href="#top" aria-label="Back to top">
          <img
            src="/logo-mark-white.png"
            alt="Anthonia Akouete logo mark"
            width={773}
            height={538}
          />
        </a>
        <span>OPERATIONS · ADMINISTRATION · CUSTOMER EXPERIENCE</span>
        <a className="back-to-top" href="#top">
          <span>BACK TO TOP</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
