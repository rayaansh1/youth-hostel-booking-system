import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Youth Office', to: '/youth-office' },
  { label: 'Rooms & Spaces', to: '/rooms' },
  { label: 'Explore Agra', to: '/explore' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];
const DRAWER_EXTRA = [
  { label: 'Reviews', to: '/reviews' },
  { label: 'Availability', to: '/availability' },
];

const readUser = () => {
  try { return JSON.parse(localStorage.getItem('yha_user')); } catch { return null; }
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { pathname } = useLocation();
  const nav = useNavigate();

  useEffect(() => {
    setUser(readUser());
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the drawer on navigation, lock page scroll while open, Esc to close
  useEffect(() => { setOpen(false); setUser(readUser()); }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const logout = () => {
    localStorage.removeItem('yha_token');
    localStorage.removeItem('yha_user');
    setUser(null);
    nav('/');
  };

  const linkClass = ({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`;

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="gov-strip">
          <div className="container gov-strip__in">
            <span><b>Ministry of Youth Affairs &amp; Sports</b></span>
            <span className="gov-strip__hi" lang="hi">युवा कार्यक्रम एवं खेल मंत्रालय</span>
          </div>
        </div>

        <div className="nav">
          <div className="container nav__inner">
            <Link to="/" className="brand" aria-label="Youth Hostel Agra, home">
              <span className="brand__mark" aria-hidden="true">YH</span>
              <span>
                <span className="brand__name">Youth Hostel Agra</span>
                <span className="brand__sub">Est. 1956 · Government approved</span>
              </span>
            </Link>

            <nav className="nav__links" aria-label="Main">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
              ))}
            </nav>

            <div className="nav__actions">
              {user ? (
                <>
                  {user.role === 'admin' && <Link to="/admin" className="nav__admin">Admin</Link>}
                  <button onClick={logout} className="btn btn-outline" style={{ minHeight: 40, padding: '0 16px' }}>Logout</button>
                </>
              ) : (
                <Link to="/rooms" className="btn btn-primary" style={{ minHeight: 42 }}>Book now</Link>
              )}
              <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__top">
            <span className="brand__name" style={{ fontSize: 18 }}>Youth Hostel Agra</span>
            <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
          </div>
          {[...LINKS, ...DRAWER_EXTRA].map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `drawer__link${isActive ? ' is-active' : ''}`}>{l.label}</NavLink>
          ))}
          <Link to="/rooms" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 28 }}>Book now</Link>
          {user && <button onClick={logout} className="btn btn-outline btn-block" style={{ marginTop: 12 }}>Logout</button>}
        </div>
      )}
    </>
  );
}
