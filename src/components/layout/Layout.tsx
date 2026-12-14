import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useAppStore } from '../../store/useAppStore';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export function Layout() {
  const theme = useAppStore((state) => state.theme);
  useScrollToTop();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#140b10' : '#f2e7d8');
  }, [theme]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {<Header />}
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
