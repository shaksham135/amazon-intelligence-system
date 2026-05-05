
const InsightScore = ({ score }) => {
  // SVG calculation
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  let color = '#ef4444'; // Red
  if (score >= 50) color = '#f59e0b'; // Yellow
  if (score >= 80) color = '#10b981'; // Green

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-main)' }}>Opportunity Score</h3>
      <div style={{ position: 'relative', width: '100px', height: '100px' }}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'var(--text-main)'
        }}>
          {score}
        </div>
      </div>
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center' }}>
        AI confidence in success
      </p>
    </div>
  );
};

export default InsightScore;
