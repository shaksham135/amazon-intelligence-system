import { useEffect, useState, useCallback } from 'react';
import { getHistory, deleteReport } from '../services/api';
import { Trash2, Clock, Plus, BarChart4 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ userId, currentReportId, refreshTrigger, onNew }) => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  const loadHistory = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await getHistory(userId);
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  }, [userId]);

  useEffect(() => {
    const init = async () => {
      await loadHistory();
    };
    init();
  }, [loadHistory, refreshTrigger]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await deleteReport(id);
      setHistory(history.filter(h => h.id !== id));
      if (currentReportId === id) {
        navigate('/');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="sidebar">
      <div className="logo">
        <BarChart4 size={28} />
        <span>AmzIntel AI</span>
      </div>

      <button 
        onClick={onNew}
        className="btn-primary"
        style={{ 
          marginBottom: '2rem', 
          width: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '0.75rem',
          padding: '0.85rem'
        }}
      >
        <Plus size={20} />
        New Analysis
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 0.5rem', marginBottom: '1rem' }}>
        <Clock size={16} className="icon-blue" />
        <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recent Reports</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
        {history.length === 0 ? (
          <div style={{ padding: '2rem 1rem', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No recent history found.</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id}
              onClick={() => navigate(`/report/${item.id}`)}
              className={`nav-item ${currentReportId == item.id ? 'active' : ''}`}
              style={{
                position: 'relative',
                paddingRight: '2.5rem'
              }}
            >
              <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.15rem', color: currentReportId == item.id ? 'white' : 'inherit' }}>
                  {item.productName}
                </div>
                <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>
                  {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </div>
              </div>
              <button 
                onClick={(e) => handleDelete(e, item.id)}
                style={{ 
                  position: 'absolute', 
                  right: '0.75rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  background: 'none', 
                  border: 'none', 
                  color: '#f43f5e', 
                  cursor: 'pointer', 
                  padding: '0.25rem', 
                  opacity: 0,
                  transition: 'opacity 0.2s'
                }}
                className="delete-btn"
              >
                <Trash2 size={16} />
              </button>
              <style dangerouslySetInnerHTML={{ __html: `
                .nav-item:hover .delete-btn { opacity: 0.7 !important; }
                .delete-btn:hover { opacity: 1 !important; transform: translateY(-50%) scale(1.1) !important; }
              `}} />
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: 'auto', padding: '1.5rem 0 0 0', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.8 }}>
           <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></div>
           <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>System Online</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
