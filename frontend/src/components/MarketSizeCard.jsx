import { TrendingUp, Info } from 'lucide-react';

const MarketSizeCard = ({ marketSize }) => {
  if (!marketSize) return null;

  // Format currency
  const formattedRevenue = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(marketSize.estimatedMonthlyRevenue);

  const confidenceScore = marketSize.confidenceLevel === 'High' ? 92 : 65;

  return (
    <div className="card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(30, 41, 59, 0.7) 100%)' }}>
      <h3 className="card-title">
        <TrendingUp size={24} className="icon-green" />
        Market Potential
      </h3>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: '500' }}>
          Est. Monthly Revenue
        </p>
        <div style={{ fontSize: '2.75rem', fontWeight: '800', color: 'var(--accent-color)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          {formattedRevenue}
        </div>
        
        <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Info size={14} /> AI Confidence
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-color)' }}>{confidenceScore}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ 
              width: `${confidenceScore}%`, 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--accent-color), #34d399)',
              borderRadius: '10px',
              transition: 'width 1s ease-out'
            }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketSizeCard;
