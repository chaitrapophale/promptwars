'use client';

import { useEvent } from '@/lib/eventContext';
import { t } from '@/lib/i18n';
import { EventMode } from '@/lib/mockData';

const modes: EventMode[] = ['Wedding', 'Conference', 'Concert', 'Exhibition'];

export default function DemoController() {
  const { state, dispatch, startSimulation, pauseSimulation, resetSimulation } = useEvent();
  const lang = state.language;

  const formatTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return (
    <div className="demo-controller glass-panel">
      <div className="demo-header">
        <span className="demo-label">🎬 {t('demo.title', lang)}</span>
        <span className="demo-time">T+{formatTime(state.simulationTime)}</span>
      </div>

      <div className="demo-controls">
        {state.isSimulating ? (
          <button className="demo-btn" onClick={pauseSimulation}>⏸ {t('demo.pause', lang)}</button>
        ) : (
          <button className="demo-btn demo-btn-play" onClick={startSimulation}>▶ {t('demo.play', lang)}</button>
        )}
        <button className="demo-btn" onClick={resetSimulation}>↺ {t('demo.reset', lang)}</button>
      </div>

      <div className="demo-speed">
        <span className="speed-label">{t('demo.speed', lang)}:</span>
        {[1, 2, 5].map(s => (
          <button
            key={s}
            className={`speed-btn ${state.simulationSpeed === s ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_SIMULATION_SPEED', speed: s })}
          >{s}x</button>
        ))}
      </div>

      <div className="demo-modes">
        {modes.map(m => (
          <button
            key={m}
            className={`mode-btn-mini ${state.mode === m ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_MODE', mode: m })}
          >{m}</button>
        ))}
      </div>

      <div className="demo-profile">
        <span className={`profile-badge tone-${state.profile.uiTone}`}>
          {state.profile.uiTone} • {state.profile.navigationStrictness} nav • {state.profile.alertFrequency} alerts
        </span>
      </div>

      {/* Timeline bar */}
      <div className="timeline-bar">
        <div className="timeline-fill" style={{ width: `${Math.min(100, (state.simulationTime / 65) * 100)}%` }}></div>
      </div>

      <style jsx>{`
        .demo-controller {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          width: 320px;
          padding: 1rem;
          border-radius: 16px;
          z-index: 100;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .demo-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }
        .demo-label {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--accent-primary);
        }
        .demo-time {
          font-family: monospace;
          font-size: 0.85rem;
          color: var(--text-secondary);
          background: rgba(255,255,255,0.05);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }
        .demo-controls {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .demo-btn {
          flex: 1;
          padding: 0.4rem;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 500;
          background: rgba(255,255,255,0.08);
          color: var(--text-primary);
          border: 1px solid rgba(255,255,255,0.1);
          cursor: pointer;
          transition: all 0.2s;
        }
        .demo-btn:hover { background: rgba(255,255,255,0.12); }
        .demo-btn-play {
          background: rgba(99, 102, 241, 0.2);
          border-color: rgba(99, 102, 241, 0.4);
          color: var(--accent-primary);
        }
        .demo-speed {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-bottom: 0.5rem;
        }
        .speed-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-right: 0.25rem;
        }
        .speed-btn {
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          background: rgba(255,255,255,0.05);
          color: var(--text-secondary);
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }
        .speed-btn.active {
          background: rgba(99, 102, 241, 0.2);
          color: var(--accent-primary);
          border-color: rgba(99, 102, 241, 0.3);
        }
        .demo-modes {
          display: flex;
          gap: 0.35rem;
          margin-bottom: 0.5rem;
        }
        .mode-btn-mini {
          flex: 1;
          padding: 0.25rem;
          border-radius: 6px;
          font-size: 0.7rem;
          background: rgba(255,255,255,0.05);
          color: var(--text-muted);
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }
        .mode-btn-mini.active {
          background: rgba(99, 102, 241, 0.15);
          color: var(--text-primary);
          border-color: rgba(99, 102, 241, 0.3);
        }
        .demo-profile {
          margin-bottom: 0.5rem;
        }
        .profile-badge {
          font-size: 0.7rem;
          color: var(--text-muted);
          padding: 0.15rem 0.4rem;
          background: rgba(255,255,255,0.03);
          border-radius: 4px;
          display: inline-block;
          text-transform: capitalize;
        }
        .timeline-bar {
          height: 3px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          overflow: hidden;
        }
        .timeline-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
          border-radius: 2px;
          transition: width 0.5s ease;
        }
      `}</style>
    </div>
  );
}
