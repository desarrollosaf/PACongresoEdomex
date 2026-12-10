'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

type DropdownKey = 'congreso' | 'legislatura' | 'transparencia' | 'comunicacion' | 'contacto' | null;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<DropdownKey>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (key: DropdownKey) => setOpen(prev => prev === key ? null : key);

  const isDesktop = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 992px)').matches;

  const Dropdown = ({ id, label, children }: { id: DropdownKey; label: string; children: React.ReactNode }) => (
    <div
      className={`w-dropdown${open === id ? ' w--open' : ''}`}
      onMouseEnter={() => { if (isDesktop()) setOpen(id); }}
      onMouseLeave={() => { if (isDesktop()) setOpen(null); }}
    >
      <div className="w-dropdown-toggle" onClick={() => toggle(id)} style={{ cursor: 'pointer' }}>
        <div className="w-icon-dropdown-toggle"></div>
        <div className="menu-option">{label}</div>
      </div>
      {open === id && (
        <nav className="dropdown-list w-dropdown-list w--open" onClick={() => setOpen(null)}>
          {children}
        </nav>
      )}
    </div>
  );

  return (
    <header className="section-2" ref={headerRef}>
      <div className="div-block-8">
        <div className="navbar w-nav">
          <Link href="/" aria-current="page" className="w-nav-brand">
            <img
              src="/images/congreso_logo_horizontal.png"
              loading="lazy"
              sizes="(max-width: 5195px) 100vw, 5195px"
              srcSet="/images/congreso_logo_horizontal-p-500.png 500w, /images/congreso_logo_horizontal-p-800.png 800w, /images/congreso_logo_horizontal-p-1080.png 1080w, /images/congreso_logo_horizontal-p-1600.png 1600w, /images/congreso_logo_horizontal-p-2000.png 2000w, /images/congreso_logo_horizontal-p-2600.png 2600w, /images/congreso_logo_horizontal-p-3200.png 3200w, /images/congreso_logo_horizontal.png 5195w"
              alt="Logo"
              className="image"
            />
          </Link>

          <div className="container-4 container-5 w-container">
            <nav className={`nav-menu w-nav-menu${menuOpen ? ' w--nav-menu-open' : ''}`}>
              <Dropdown id="congreso" label="Tu Congreso">
                <Link href="/que-es-el-congreso" className="link-nav-menu w-dropdown-link">¿Qué es el Congreso?</Link>
                <Link href="/dependencias" className="link-nav-menu w-dropdown-link">Dependencias</Link>
                <Link href="/arte-y-cultura" className="link-nav-menu w-dropdown-link">Arte y Cultura</Link>
              </Dropdown>

              <Dropdown id="legislatura" label="Legislatura">
                <Link href="/diputados" className="link-nav-menu w-dropdown-link">Integrantes</Link>
                <Link href="/parlamentarios" className="link-nav-menu w-dropdown-link">Grupos Parlamentarios</Link>
                <Link href="/diputacion-permanente" className="link-nav-menu w-dropdown-link">Diputación Permanente</Link>                <Link href="/junta-de-coordinacion-politica" className="link-nav-menu w-dropdown-link">Junta de Coordinación Política</Link>
                <Link href="/comisiones" className="link-nav-menu w-dropdown-link">Comisiones y Comités</Link>
              </Dropdown>

              <Link href="/trabajo-legislativo" className="link-block-3 w-inline-block" onClick={() => setOpen(null)}>
                <div className="menu-option">Actividad Legislativa</div>
              </Link>

              <Link href="https://transparenciaplem.gob.mx/" className="link-block-3 w-inline-block" onClick={() => setOpen(null)}>
                <div className="menu-option">Transparencia</div>
              </Link>

              <Dropdown id="comunicacion" label="Comunicación">
                <Link href="/comunicados" className="link-nav-menu w-dropdown-link">Comunicados</Link>
                <Link href="/sintesis-informativa" className="link-nav-menu w-dropdown-link">Síntesis informativa</Link>
                <a href="https://dialogo.congresoedomex.gob.mx/" target="_blank" rel="noreferrer" className="link-nav-menu w-dropdown-link">Diálogo</a>
                <Link href="/notas-hora-por-hora" className="link-nav-menu w-dropdown-link">Notas Hora x Hora</Link>
              </Dropdown>

              <Link href="https://administracionyfinanzasplem.gob.mx/directorio/directorio" className="link-block-3 w-inline-block" onClick={() => setOpen(null)}>
                <div className="menu-option">Directorio</div>
              </Link>
            </nav>

            <div
              className={`menu-button w-nav-button${menuOpen ? ' w--open' : ''}`}
              onClick={() => setMenuOpen(prev => !prev)}
              style={{ cursor: 'pointer' }}
            >
              <div className="w-icon-nav-menu"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
