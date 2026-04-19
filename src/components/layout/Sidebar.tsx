'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEvent } from '@/lib/eventContext';
import { t } from '@/lib/i18n';
import { supportedLanguages, languageNames } from '@/lib/i18n';
import { Language } from '@/lib/mockData';


const navItems = [
  { key: 'nav.overview' as const, path: '/dashboard', icon: '📊' },
  { key: 'nav.tasks' as const, path: '/dashboard/tasks', icon: '✅' },
  { key: 'nav.heatmap' as const, path: '/dashboard/heatmap', icon: '🗺️' },
  { key: 'nav.assistant' as const, path: '/dashboard/assistant', icon: '✨' },
  { key: 'nav.schedule' as const, path: '/dashboard/schedule', icon: '📅' },
  { key: 'nav.vendors' as const, path: '/dashboard/vendors', icon: '🏪' },
  { key: 'nav.logistics' as const, path: '/dashboard/logistics', icon: '🔧' },
  { key: 'nav.venueSetup' as const, path: '/dashboard/venue-setup', icon: '📍' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const modeParam = searchParams.get('mode') || '';
  const { state, dispatch } = useEvent();
  const lang = state.language;

  const isActive = (path: string) => {
    if (path === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(path);
  };

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <Link href="/" className="logo gradient-text">PulseArena</Link>

        {/* Role Switcher */}
        <div className="role-switcher mt-4">
          <button
            className={`role-btn ${state.activeRole === 'Manager' ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', role: 'Manager' })}
          >{t('general.manager', lang)}</button>
          <button
            className={`role-btn ${state.activeRole === 'Worker' ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', role: 'Worker' })}
          >{t('general.worker', lang)}</button>
        </div>

        {/* Event Mode Badge */}
        <div className="mode-badge mt-2">
          {state.mode} • {state.profile.uiTone}
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <Link
            key={item.path}
            href={`${item.path}${modeParam ? `?mode=${modeParam}` : ''}`}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {t(item.key, lang)}
          </Link>
        ))}
      </nav>

      {/* Language Selector */}
      <div className="language-selector mt-4">
        <select
          value={state.language}
          onChange={(e) => dispatch({ type: 'SET_LANGUAGE', language: e.target.value as Language })}
          className="lang-select"
        >
          {supportedLanguages.map((l: Language) => (

            <option key={l} value={l}>{languageNames[l]}</option>
          ))}
        </select>
      </div>

      {/* User Profile */}
      <div className="user-profile mt-auto">
        <div className="avatar">
          {state.activeRole === 'Manager' ? '👩‍💼' : '👷‍♂️'}
        </div>
        <div className="user-info">
          <div className="user-name">{state.activeRole === 'Manager' ? 'Sarah Jenkins' : 'David Cho'}</div>
          <div className="user-role">{t(state.activeRole === 'Manager' ? 'general.manager' : 'general.worker', lang)}</div>
        </div>
      </div>

      <style jsx>{`
        .mode-badge {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: capitalize;
          padding: 0.25rem 0.5rem;
          background: rgba(255,255,255,0.03);
          border-radius: 6px;
          text-align: center;
        }
        .nav-icon {
          margin-right: 0.5rem;
          font-size: 1rem;
        }
        .lang-select {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          padding: 0.5rem;
          border-radius: 8px;
          font-family: inherit;
          font-size: 0.85rem;
          outline: none;
          cursor: pointer;
        }
        .lang-select option {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }
      `}</style>
    </aside>
  );
}
