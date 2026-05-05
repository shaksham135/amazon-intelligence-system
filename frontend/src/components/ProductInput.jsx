import { useState } from 'react';
import { Search, Sparkles, RefreshCw } from 'lucide-react';

const ProductInput = ({ onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');
  const [forceRefresh, setForceRefresh] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url, forceRefresh);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto 4rem auto' }}>
      <div 
        className="card" 
        style={{ 
          padding: '0.75rem', 
          borderRadius: '24px', 
          background: 'rgba(255, 255, 255, 0.02)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
        }}
      >
        <form onSubmit={handleSubmit} className="product-input-form" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', zIndex: 2 }}>
              <Search size={22} />
            </div>
            <input
              type="url"
              placeholder="Paste Amazon product link (URL) here..."
              className="premium-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              disabled={isLoading}
              style={{ paddingLeft: '3.75rem', background: 'transparent', border: 'none', width: '100%', position: 'relative', zIndex: 1 }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingRight: '0.5rem', position: 'relative', zIndex: 10, flex: '0 1 auto' }}>
            <div 
              onClick={() => !isLoading && setForceRefresh(!forceRefresh)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                cursor: 'pointer', 
                padding: '0.75rem 1.25rem', 
                borderRadius: '16px',
                background: forceRefresh ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.03)',
                border: '1px solid',
                borderColor: forceRefresh ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255,255,255,0.05)',
                color: forceRefresh ? 'var(--primary-color)' : 'var(--text-muted)',
                fontSize: '0.875rem',
                fontWeight: '600',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                whiteSpace: 'nowrap'
              }}
            >
              <RefreshCw size={16} className={forceRefresh ? 'animate-spin' : ''} style={{ transform: forceRefresh ? 'rotate(180deg)' : 'none', transition: 'transform 0.5s' }} />
              <span>Force Refresh</span>
            </div>
            
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={isLoading || !url.trim()}
              style={{ 
                minWidth: '160px', 
                padding: '0.85rem 1.75rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                justifyContent: 'center',
                cursor: (isLoading || !url.trim()) ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? (
                <span>Analyzing...</span>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Analyze</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '1.75rem', opacity: 0.6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: '500' }}>
          <span style={{ color: 'var(--accent-color)' }}>✦</span> Real-time Scraping
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: '500' }}>
          <span style={{ color: 'var(--accent-color)' }}>✦</span> LLaMA 3.3 Engine
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: '500' }}>
          <span style={{ color: 'var(--accent-color)' }}>✦</span> Multi-Page PDF
        </div>
      </div>
    </div>
  );
};

export default ProductInput;
