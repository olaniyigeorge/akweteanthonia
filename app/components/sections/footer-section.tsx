export function FooterSection() {
  return (
    <footer className="site-end">
      <div className="site-end-inner">
        <a className="footer-logo" href="#top">
          <img
            src="/logo.png"
            alt="Anthonia Akouete — Operations Specialist"
            width={1042}
            height={491}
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
