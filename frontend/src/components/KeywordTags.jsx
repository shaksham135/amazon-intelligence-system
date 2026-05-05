import { Tag } from 'lucide-react';

const KeywordTags = ({ keywords }) => {
  if (!keywords || keywords.length === 0) return null;

  return (
    <div className="card col-span-2">
      <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Tag size={20} className="icon-blue" /> Top SEO Keywords
      </h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {keywords.map((kw, idx) => (
          <span 
            key={idx} 
            style={{ 
              background: 'rgba(59, 130, 246, 0.1)', 
              color: '#3b82f6', 
              border: '1px solid rgba(59, 130, 246, 0.2)',
              padding: '0.25rem 0.75rem', 
              borderRadius: '20px',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
};

export default KeywordTags;
