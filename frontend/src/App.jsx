import React, { useState, useRef, useEffect } from 'react';
import InputForm from './components/InputForm.jsx';
import AnalyticsDashboard from './components/AnalyticsDashboard.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import { predictCrop } from './services/api.js';

const appStyle = {
  minHeight: '100vh',
  backgroundColor: '#f8fafc',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const headerStyle = {
  backgroundColor: '#ffffff',
  borderBottom: '1px solid #e5e7eb',
  padding: '20px 40px',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const headerContentStyle = {
  maxWidth: '1400px',
  margin: '0 auto',
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
};

const logoStyle = {
  width: '48px',
  height: '48px',
  backgroundColor: '#ecfdf5',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '24px',
};

const titleStyle = {
  fontSize: '22px',
  fontWeight: '700',
  color: '#1f2937',
  margin: 0,
};

const subtitleStyle = {
  fontSize: '13px',
  color: '#6b7280',
  margin: 0,
};

const mainStyle = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '32px 40px',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: '400px 1fr',
  gap: '32px',
  alignItems: 'start',
};

const gridMobileStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '32px',
};

const placeholderStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '60px 40px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '400px',
};

const placeholderIconStyle = {
  width: '80px',
  height: '80px',
  backgroundColor: '#f3f4f6',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '36px',
  marginBottom: '24px',
};

const placeholderTitleStyle = {
  fontSize: '18px',
  fontWeight: '600',
  color: '#374151',
  marginBottom: '8px',
};

const placeholderTextStyle = {
  fontSize: '14px',
  color: '#9ca3af',
  maxWidth: '280px',
};

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 900);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (result && dashboardRef.current) {
      dashboardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  const handleSubmit = async (payload) => {
    setIsLoading(true);
    setApiError('');
    setResult(null);

    try {
      const data = await predictCrop(payload);
      setResult(data);
    } catch (error) {
      setApiError(error.message || 'Prediction failed. Check input or backend.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={appStyle}>
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <div style={logoStyle}>🌱</div>
          <div>
            <h1 style={titleStyle}>Precision Agriculture</h1>
            <p style={subtitleStyle}>Intelligent Crop Analytics Platform</p>
          </div>
        </div>
      </header>

      <main style={mainStyle}>
        <div style={isMobile ? gridMobileStyle : gridStyle}>
          <div>
            <InputForm
              onSubmit={handleSubmit}
              isLoading={isLoading}
              apiError={apiError}
            />
          </div>

          <div ref={dashboardRef}>
            {isLoading && (
              <div style={placeholderStyle}>
                <LoadingSpinner />
              </div>
            )}

            {!isLoading && !result && (
              <div style={placeholderStyle}>
                <div style={placeholderIconStyle}>📊</div>
                <div style={placeholderTitleStyle}>No Prediction Yet</div>
                <p style={placeholderTextStyle}>
                  Enter crop parameters and click "Generate Prediction" to view analytics.
                </p>
              </div>
            )}

            {!isLoading && result && (
              <AnalyticsDashboard result={result} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
