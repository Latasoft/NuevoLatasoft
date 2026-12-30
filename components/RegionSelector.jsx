'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, Globe, X } from 'lucide-react';
import { FaGlobeAmericas } from 'react-icons/fa';
import chile from 'public/images/b-ch.webp';
import mexico from 'public/images/b-mx.png';
import { useLang, useT } from './LanguageContext';
import RegionGlobe from './RegionGlobe';
import styles from './RegionSelector.module.css';

const regions = [
  { id: 'CL', name: 'Chile', flag: chile },
  { id: 'MX', name: 'México', flag: mexico },
  { id: 'LATAM', name: 'Resto de Latinoamérica' },
];

function showSelector(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  // Empezar por la pregunta evita que el primer país parezca preseleccionado.
  dialog.querySelector('h2').focus({ preventScroll: true });
}

function RegionIcon({ option }) {
  if (!option) return <Globe size={18} aria-hidden="true" />;
  if (!option.flag) return <FaGlobeAmericas aria-hidden="true" className={styles.americas} />;
  return <img alt="" className={styles.flag} src={option.flag.src} />;
}

export function RegionButton() {
  const t = useT();
  const { region, regionDialog } = useLang();
  const current = regions.find(option => option.id === region);
  const label = current ? t(current.name) : t('Región');

  return (
    <button type="button" className={styles.trigger} aria-haspopup="dialog"
      aria-label={t('Cambiar región') + (current ? ', ' + label : '')}
      title={t('Cambiar región')} onClick={() => showSelector(regionDialog.current)}>
      <RegionIcon option={current} />
      <span className="hidden sm:inline">{region === 'LATAM' ? 'LATAM' : label}</span>
      <ChevronDown aria-hidden="true" size={14} />
    </button>
  );
}

export function RegionBanner() {
  const t = useT();
  const { region, regionReady, selectRegion, regionDialog } = useLang();
  const pathname = usePathname();

  useEffect(() => {
    const dialog = regionDialog.current;
    if (regionReady && pathname === '/' && !region) showSelector(dialog);
    return () => dialog.close();
  }, [pathname, region, regionReady, regionDialog]);

  return (
    <dialog ref={regionDialog} className={styles.banner} aria-labelledby="region-title" aria-describedby="region-description">
      <div className={styles.panel}>
        <RegionGlobe className={styles.globe} />
        <div className={styles.intro}>
          <div className={styles.brand}>LATASOFT</div>
          <h2 id="region-title" tabIndex={-1} className="outline-none">{t('¿Desde dónde nos visitas?')}</h2>
          <p id="region-description">{t('Elige tu región para ver los precios y las opciones de contacto disponibles.')}</p>
        </div>
        <div className={styles.options}>
          {regions.map(option => {
            const current = region === option.id;
            const Icon = current ? Check : ArrowRight;
            return (
              <button key={option.id} type="button" className={styles.choice}
                aria-pressed={current} onClick={() => selectRegion(option.id)}>
                <RegionIcon option={option} />
                <span>{t(option.name)}</span>
                <Icon aria-hidden="true" size={19} strokeWidth={2.2} />
              </button>
            );
          })}
        </div>
        <button type="button" className={styles.close} aria-label={t('Cerrar')}
          onClick={() => regionDialog.current.close()}>
          <X size={21} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
