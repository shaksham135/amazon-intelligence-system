import { Crosshair, Star } from 'lucide-react';

const CompetitorComparison = ({ competitors }) => {
  if (!competitors || competitors.length === 0) return null;

  return (
    <div className="card col-span-3">
      <h3 className="card-title">
        <Crosshair size={24} color="#f59e0b" />
        Top Competitors
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        {competitors.map((comp, idx) => (
          <div key={idx} style={{ backgroundColor: 'rgba(15,23,42,0.4)', padding: '1.25rem', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{comp.name}</h4>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontWeight: '600', color: '#10b981' }}>₹{comp.price.toLocaleString('en-IN')}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b' }}>
                <Star size={16} fill="#f59e0b" /> {comp.rating}
              </span>
            </div>
            
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <strong>Key Differences:</strong>
              <p style={{ marginTop: '0.25rem' }}>{comp.differences}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompetitorComparison;
