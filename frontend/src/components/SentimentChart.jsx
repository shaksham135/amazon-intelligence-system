import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SentimentChart = ({ sentiment }) => {
  if (!sentiment) return null;

  const data = [
    { name: 'Positive', value: sentiment.positive, color: '#10b981' },
    { name: 'Neutral', value: sentiment.neutral, color: '#f59e0b' },
    { name: 'Negative', value: sentiment.negative, color: '#ef4444' },
  ];

  return (
    <div className="card" style={{ flex: 1 }}>
      <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-main)', fontSize: '1rem' }}>Sentiment Analysis (%)</h3>
      <div style={{ width: '100%', height: '150px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 30, top: 0, bottom: 0 }}>
            <XAxis type="number" hide domain={[0, 100]} />
            <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={11} width={60} />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: 'white' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={18}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentChart;
