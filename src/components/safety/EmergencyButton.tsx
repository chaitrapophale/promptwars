'use client';

export default function EmergencyButton() {
  const handleEmergency = () => {
    alert('🚨 Emergency SOS Activated!\n\nYour location has been shared with the safety team.\nA security member is being dispatched to your area.\n\nNearest Medical Station: South Wing');
  };

  return (
    <>
      <button className="sos-button" onClick={handleEmergency}>
        <span className="sos-icon">🆘</span>
        <span className="sos-text">Emergency SOS</span>
      </button>

      <style jsx>{`
        .sos-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: rgba(239, 68, 68, 0.15);
          border: 2px solid rgba(239, 68, 68, 0.4);
          border-radius: 50px;
          color: #ef4444;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
          animation: sosPulse 3s ease-in-out infinite;
        }
        .sos-button:hover {
          background: rgba(239, 68, 68, 0.25);
          border-color: rgba(239, 68, 68, 0.6);
          transform: scale(1.02);
        }
        .sos-icon { font-size: 1.2rem; }
        @keyframes sosPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); }
          50% { box-shadow: 0 0 0 8px rgba(239, 68, 68, 0); }
        }
      `}</style>
    </>
  );
}
