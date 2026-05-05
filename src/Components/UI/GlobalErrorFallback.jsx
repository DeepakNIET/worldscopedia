import React from 'react';
import { NavLink } from 'react-router-dom';

const GlobalErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem',
      backgroundColor: '#050505',
      color: '#fff'
    }}>
      <h1 className="heading-xl" style={{ color: '#ff4d4d', marginBottom: '2rem' }}>Oops! Something went wrong.</h1>
      <p className="paragraph" style={{ marginBottom: '3rem', maxWidth: '600px' }}>
        {error.message || "An unexpected error occurred while loading this page."}
      </p>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button 
          onClick={resetErrorBoundary}
          className="glow-btn btn bg-blue-box" 
          style={{ padding: '1rem 3rem', fontSize: '1.6rem' }}
        >
          Try Again
        </button>
        <NavLink to="/">
          <button 
            className="glow-btn btn bg-white-box" 
            style={{ padding: '1rem 3rem', fontSize: '1.6rem', color: '#000' }}
          >
            Go Home
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default GlobalErrorFallback;
