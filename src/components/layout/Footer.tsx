import { Link } from 'react-router-dom';
import { footerNav } from '../../data/navigation';
import { CONTACT } from '../../lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-promo">
        <div className="container footer-promo__inner">
          <p>
            <span>Open source</span> This magazine is also a free website template. Download it, fork it and make it
            yours.
          </p>
          <div className="footer-promo__links">
            <Link to="/free-website-template">Free website template</Link>
            <a href={CONTACT.hire} target="_blank" rel="noopener noreferrer">
              Hire the developer
            </a>
                <a href="https://docs.jawadiftikhar.com/docs/zaika.html">Documentation</a>
          </div>
        </div>
      </div>

      <div className="footer-top container">
        <div className="footer-brand">
          <Link to="/" className="footer-brand__logo" aria-label="ZA’IKA home">
            <span className="footer-brand__mark" aria-hidden="true">
              Z
            </span>
            <span>ZA’IKA</span>
          </Link>
          <p className="footer-brand__urdu" lang="ur" dir="rtl">
            ذائقہ
          </p>
          <p className="footer-brand__intro">
            Pakistani food, written for people who cook. Tested recipes, regional stories and the kitchen notes that
            make dinner possible.
          </p>
          <p className="footer-brand__meta">
            Issue 01 <span aria-hidden="true">·</span> Winter 2026
            <br />
            Lahore, Pakistan
          </p>
        </div>

        <div className="footer-grid">
          {footerNav.map((group) => (
            <div key={group.title} className="footer-group">
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© {new Date().getFullYear()} ZA’IKA. All rights reserved.</p>
        <p className="footer-bottom__disclaimer">
          Ingredient prices in PKR are clearly labelled illustrative estimates, not current market prices. Ratings and
          nutrition figures are seeded editorial estimates for this demonstration edition.
        </p>
        <Link className="footer-bottom__back" to="/recipes">
          Recipe index <span aria-hidden="true">↑</span>
        </Link>
      </div>
    </footer>
  );
}
