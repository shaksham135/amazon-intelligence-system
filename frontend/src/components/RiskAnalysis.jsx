import { AlertTriangle } from 'lucide-react';

const RiskAnalysis = ({ risks }) => {
  if (!risks || risks.length === 0) return null;

  return (
    <div className="card" style={{ border: '1px solid rgba(239, 68, 68, 0.2)', background: 'linear-gradient(180deg, rgba(239, 68, 68, 0.05) 0%, rgba(0,0,0,0) 100%)' }}>
      <h3 style={{ margin: '0 0 1rem 0', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <AlertTriangle size={20} /> Top Risks
      </h3>
      <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {risks.map((risk, idx) => (
          <li key={idx} style={{ lineHeight: '1.5' }}>{risk}</li>
        ))}
      </ul>
    </div>
  );
};

export default RiskAnalysis;
