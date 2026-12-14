import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { categoryMenu, primaryNav, recipeMenu, regionalMenu, utilityNav } from '../../data/navigation';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mobile-menu__top">
            <span className="mobile-menu__issue">Issue 01 · Winter Kitchen</span>
            <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
              <X size={22} />
            </button>
          </div>

          <div className="mobile-menu__brand">
            <span lang="ur" dir="rtl">
              ذائقہ
            </span>
            <strong>ZA’IKA</strong>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            <div className="mobile-menu__group">
              <p className="eyebrow">The Magazine</p>
              {primaryNav.map((link, index) => (
                <Link key={link.to} to={link.to} onClick={onClose} className="mobile-menu__link">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mobile-menu__group">
              <p className="eyebrow">Recipe Index</p>
              {[...recipeMenu.slice(0, 5), ...categoryMenu.slice(0, 4)].map((link) => (
                <Link key={link.to} to={link.to} onClick={onClose} className="mobile-menu__link mobile-menu__link--small">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mobile-menu__group">
              <p className="eyebrow">Regions</p>
              {regionalMenu.slice(0, 5).map((link) => (
                <Link key={link.to} to={link.to} onClick={onClose} className="mobile-menu__link mobile-menu__link--small">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="mobile-menu__utilities">
            {utilityNav.map((link) => (
              <Link key={link.to} to={link.to} onClick={onClose} className="text-link">
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
