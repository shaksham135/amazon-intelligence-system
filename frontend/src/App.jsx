import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom';
import ProductInput from './components/ProductInput';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import IntelligenceGuide from './components/IntelligenceGuide';
import { analyzeProduct, getReport } from './services/api';

const MainLayout = ({ user, onLogout }) => {
  const [analysisData, setAnalysisData] = useState(null);
  const [cacheMeta, setCacheMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  const location = useLocation();
  const navigate = useNavigate();

  // Reset state when navigating to home
  useEffect(() => {
    if (location.pathname === '/') {
      // Defer state updates to avoid cascading renders warning
      setTimeout(() => {
        setAnalysisData(null);
        setCacheMeta(null);
        setError('');
      }, 0);
    }
  }, [location.pathname]);

  const handleAnalyze = async (url, forceRefresh) => {
    setIsLoading(true);
    setError('');
    try {
      const response = await analyzeProduct(url, forceRefresh, user.userId);
      setAnalysisData(response.data);
      setCacheMeta({ cached: response.cached, createdAt: response.createdAt });
      setRefreshTrigger(prev => prev + 1); // Trigger sidebar to reload
    } catch {
      setError('Failed to analyze product. Ensure the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysisData(null);
    setCacheMeta(null);
    setError('');
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <Sidebar 
        userId={user.userId} 
        currentReportId={location.pathname.startsWith('/report/') ? location.pathname.split('/')[2] : null} 
        refreshTrigger={refreshTrigger} 
        onNew={resetAnalysis}
      />
      
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 className="header-title" style={{ margin: 0, fontSize: '1.5rem' }}>Amazon Product Intelligence</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Hello, {user.name}</span>
            <button 
              onClick={onLogout}
              style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-main)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}
            >
              Log Out
            </button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <ProductInput onAnalyze={handleAnalyze} isLoading={isLoading} />
              
              {error && <div className="error-msg">{error}</div>}
              
              {isLoading && (
                <div className="loader-container">
                  <div className="spinner"></div>
                  <p>Analyzing product data with AI...</p>
                </div>
              )}
              
              {!isLoading && analysisData && (
                <div style={{ marginTop: '2rem' }}>
                  {cacheMeta && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                      <span style={{ 
                        background: cacheMeta.cached ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        color: cacheMeta.cached ? '#10b981' : '#3b82f6',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        {cacheMeta.cached ? '⚡ Loaded from Cache' : '🤖 Fresh AI Generation'}
                        <span style={{ opacity: 0.7, fontWeight: 'normal', marginLeft: '0.5rem' }}>
                          ({new Date(cacheMeta.createdAt).toLocaleString()})
                        </span>
                      </span>
                    </div>
                  )}
                  <Dashboard data={analysisData} />
                </div>
              )}
              
              {!isLoading && !analysisData && (
                <div style={{ marginTop: '4rem' }}>
                   <IntelligenceGuide />
                </div>
              )}
            </div>
          } />
          
          <Route path="/report/:id" element={<ReportViewer />} />
        </Routes>
      </div>
    </div>
  );
};

const ReportViewer = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      try {
        const response = await getReport(id);
        setData(response.data);
        setMeta({ createdAt: response.createdAt });
      } catch {
        setError('Report not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  if (loading) return <div className="loader-container"><div className="spinner"></div><p>Loading saved report...</p></div>;
  if (error) return <div className="error-msg">{error}</div>;
  if (!data) return null;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <span style={{ 
          background: 'rgba(16, 185, 129, 0.1)',
          color: '#10b981',
          padding: '0.5rem 1rem',
          borderRadius: '20px',
          fontSize: '0.875rem',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          💾 Saved Report
          <span style={{ opacity: 0.7, fontWeight: 'normal', marginLeft: '0.5rem' }}>
            ({new Date(meta.createdAt).toLocaleString()})
          </span>
        </span>
      </div>
      <Dashboard data={data} />
    </div>
  );
};

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return <MainLayout user={user} onLogout={handleLogout} />;
}

export default App;
