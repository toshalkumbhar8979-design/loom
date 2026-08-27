import { Link } from "react-router-dom";
import { LoomLogo } from "./LoomLogo";

const GITHUB = "https://github.com/toshalkumbhar8979-design/loomcode";

export function Footer() {
  return (
    <footer className="footer border-t border-brand-dark/10 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
        <Link to="/" className="logo-ascii">
          <LoomLogo />
        </Link>
        <div className="flex flex-wrap gap-6 text-sm tracking-wide uppercase text-brand-dark/70">
          <Link to="/#loop" className="hover:opacity-70">
            Loop
          </Link>
          <Link to="/#modes" className="hover:opacity-70">
            Modes
          </Link>
          <Link to="/#tools" className="hover:opacity-70">
            Tools
          </Link>
          <Link to="/docs" className="hover:opacity-70">
            Docs
          </Link>
        </div>
        <div className="md:ml-auto text-sm text-brand-dark/50 space-y-1">
          <p>© 2026 loomcode. All rights reserved.</p>
          <p>
            LoomCode is open source on{" "}
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">
              GitHub
            </a>{" "}
            under the MIT License.
          </p>
        </div>
      </div>
    </footer>
  );
}
