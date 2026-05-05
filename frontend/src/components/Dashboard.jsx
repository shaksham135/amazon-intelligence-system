import MarketSizeCard from './MarketSizeCard';
import ReviewInsights from './ReviewInsights';
import CompetitorComparison from './CompetitorComparison';
import StrategyRecommendations from './StrategyRecommendations';
import InsightScore from './InsightScore';
import RiskAnalysis from './RiskAnalysis';
import KeywordTags from './KeywordTags';
import SentimentChart from './SentimentChart';
import IntelligenceGuide from './IntelligenceGuide';
import { Package, Users, IndianRupee, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Dashboard = ({ data }) => {
  if (!data) return null;

  const exportPDF = async () => {
    const element = document.getElementById('dashboard-report');
    const downloadBtn = document.getElementById('download-btn');
    
    // Hide button during capture
    downloadBtn.style.visibility = 'hidden';
    
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0f172a', // Deep slate background
    });
    
    downloadBtn.style.visibility = 'visible';
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * pageWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add subsequent pages if the content is long
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`Amazon_Analysis_${data.product.name.substring(0, 20)}.pdf`);
  };

  return (
    <div id="dashboard-report" className="dashboard-grid" style={{ position: 'relative' }}>
      <button 
        id="download-btn"
        onClick={exportPDF}
        className="btn-primary" 
        style={{ 
          position: 'absolute', 
          top: '-60px', 
          right: '0', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.6rem 1.25rem',
          fontSize: '0.9rem'
        }}
      >
        <Download size={18} /> Download PDF Report
      </button>
      {/* Top Row: Product Overview & Market Size */}
      <div className="card col-span-2" style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1.25rem', borderRadius: '18px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <Package size={32} className="icon-blue" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem', color: 'var(--text-main)', lineHeight: '1.2' }}>
              {data.product.name}
            </h2>
            <div style={{ display: 'flex', gap: '2.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Price</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}>
                  <IndianRupee size={18} /> {data.product.price.toLocaleString('en-IN')}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Reviews</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={18} style={{ opacity: 0.5 }} /> {data.product.totalReviews.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <MarketSizeCard marketSize={data.marketSize} />
      
      {/* SaaS Insights Section */}
      <div className="col-span-1" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <InsightScore score={data.insightScore || 85} />
        <SentimentChart sentiment={data.sentiment} />
      </div>
      
      <RiskAnalysis risks={data.risks || []} />
      <KeywordTags keywords={data.seoKeywords || []} />
      
      {/* Middle Row: Reviews & Competitors */}
      <ReviewInsights reviews={data.reviews} />
      <CompetitorComparison competitors={data.competitors} />
      
      {/* Bottom Row: Strategy */}
      <StrategyRecommendations strategy={data.strategy} />

      {/* Methodology Guide */}
      <IntelligenceGuide />
    </div>
  );
};

export default Dashboard;
