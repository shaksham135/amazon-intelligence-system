import { TrendingUp, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const StrategyRecommendations = ({ strategy }) => {
  const [copied, setCopied] = useState(false);

  if (!strategy) return null;

  const handleCopy = () => {
    const text = `Product Improvements:\n${strategy.productImprovements.map(i => '- ' + i).join('\n')}\n\nListing Optimization:\n${strategy.listingImprovements.map(i => '- ' + i).join('\n')}\n\nMarketing Strategy:\n${strategy.marketingSuggestions.map(i => '- ' + i).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card col-span-3">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="card-title" style={{ margin: 0 }}>
          <TrendingUp size={24} color="#8b5cf6" />
          AI Strategy Generator
        </h3>
        <button 
          onClick={handleCopy}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'var(--text-main)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem' }}
        >
          {copied ? <><Check size={16} color="#10b981" /> Copied!</> : <><Copy size={16} /> Copy Strategy</>}
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Product Improvements */}
        <div style={{ backgroundColor: 'rgba(15,23,42,0.4)', padding: '1.25rem', borderRadius: 'var(--border-radius-md)', borderTop: '4px solid #3b82f6' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            Product Improvements
          </h4>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {strategy.productImprovements.map((item, i) => (
              <li key={i} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span style={{ position: 'absolute', left: 0, top: '2px', color: '#3b82f6' }}>•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Listing Improvements */}
        <div style={{ backgroundColor: 'rgba(15,23,42,0.4)', padding: '1.25rem', borderRadius: 'var(--border-radius-md)', borderTop: '4px solid #f59e0b' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            Listing Optimization
          </h4>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {strategy.listingImprovements.map((item, i) => (
              <li key={i} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span style={{ position: 'absolute', left: 0, top: '2px', color: '#f59e0b' }}>•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Marketing Suggestions */}
        <div style={{ backgroundColor: 'rgba(15,23,42,0.4)', padding: '1.25rem', borderRadius: 'var(--border-radius-md)', borderTop: '4px solid #10b981' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            Marketing Strategy
          </h4>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {strategy.marketingSuggestions.map((item, i) => (
              <li key={i} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span style={{ position: 'absolute', left: 0, top: '2px', color: '#10b981' }}>•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StrategyRecommendations;
