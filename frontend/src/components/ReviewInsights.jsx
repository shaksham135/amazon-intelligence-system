import { MessageSquare, ThumbsUp, AlertTriangle, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const ReviewInsights = ({ reviews }) => {
  const [currentQuote, setCurrentQuote] = useState(0);

  if (!reviews) return null;

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % (reviews.quotes?.length || 1));
  };

  const prevQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + (reviews.quotes?.length || 1)) % (reviews.quotes?.length || 1));
  };

  return (
    <div className="card col-span-2">
      <h3 className="card-title">
        <MessageSquare size={24} color="#3b82f6" />
        Customer Voice & Insights
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Needs & Pain Points */}
        <div>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#60a5fa' }}>
            <ThumbsUp size={18} /> Top Needs
          </h4>
          <ul style={{ listStylePosition: 'inside', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
            {reviews.topNeeds.map((need, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{need}</li>
            ))}
          </ul>

          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#f87171' }}>
            <AlertTriangle size={18} /> Pain Points
          </h4>
          <ul style={{ listStylePosition: 'inside', color: 'var(--text-main)' }}>
            {reviews.painPoints.map((pain, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{pain}</li>
            ))}
          </ul>
        </div>

        {/* Quotes Carousel */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#94a3b8' }}>
            <Quote size={18} /> Highlighted Customer Quotes
          </h4>
          
          {reviews.quotes && reviews.quotes.length > 0 ? (
            <div style={{ 
              position: 'relative', 
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)', 
              borderRadius: '16px', 
              padding: '2rem', 
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              flex: 1,
              minHeight: '200px'
            }}>
              <Quote size={32} color="rgba(255,255,255,0.1)" style={{ position: 'absolute', top: '1rem', left: '1rem' }} />
              
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-main)', textAlign: 'center', lineHeight: '1.6', zIndex: 1, padding: '0 2rem' }}>
                "{reviews.quotes[currentQuote]}"
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', zIndex: 1 }}>
                <button onClick={prevQuote} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <ChevronLeft size={20} />
                </button>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {reviews.quotes.map((_, idx) => (
                    <span key={idx} style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentQuote === idx ? '#3b82f6' : 'rgba(255,255,255,0.2)' }} />
                  ))}
                </div>
                <button onClick={nextQuote} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)' }}>No quotes available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewInsights;
