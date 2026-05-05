import { Info, Target, TrendingUp, BarChart3, AlertTriangle } from 'lucide-react';

const IntelligenceGuide = () => {
  const metrics = [
    {
      title: 'Opportunity Score',
      icon: <Target className="icon-blue" size={20} />,
      desc: (
        <span>
          AI-calculated viability rating. <br/>
          <strong style={{ color: 'var(--primary-color)' }}>Formula: [Demand + Gaps - Risk]</strong>
        </span>
      )
    },
    {
      title: 'Market Potential',
      icon: <TrendingUp className="icon-green" size={20} />,
      desc: (
        <span>
          Estimated Monthly Revenue. <br/>
          <strong style={{ color: 'var(--accent-color)' }}>Formula: (Price × Reviews × 0.3)</strong>
        </span>
      )
    },
    {
      title: 'Sentiment Analysis',
      icon: <BarChart3 className="icon-purple" size={20} />,
      desc: (
        <span>
          Customer Satisfaction Index. <br/>
          <strong style={{ color: 'var(--secondary-color)' }}>Calculated via LLaMA 3 NLP</strong>
        </span>
      )
    },
    {
      title: 'Risk Guard',
      icon: <AlertTriangle className="icon-red" size={20} />,
      desc: (
        <span>
          Market Red-Flag detection. <br/>
          <strong style={{ color: '#f87171' }}>Evaluates Seasonality & Fragility</strong>
        </span>
      )
    }
  ];

  return (
    <div className="card col-span-3 animate-in" style={{ marginTop: '2rem', background: 'rgba(255,255,255,0.02)', borderStyle: 'dashed' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Info size={24} className="icon-blue" />
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Intelligence Methodology</h2>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
        {metrics.map((m, i) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              {m.icon}
              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{m.title}</h4>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              {m.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntelligenceGuide;
