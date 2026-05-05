import React from 'react';

const SkeletonCard = () => {
  return (
    <li className="country-card card skeleton-card">
      <div className="container-card bg-white-box" style={{ padding: '20px' }}>
        <div className="skeleton-img" style={{ width: '100%', height: '16rem', borderRadius: '6px', marginBottom: '2rem' }}></div>
        <div className="countryInfo">
            <div className="skeleton-text" style={{ width: '80%', height: '2.8rem', marginBottom: '1.6rem' }}></div>
            <div className="skeleton-text" style={{ width: '60%', height: '1.6rem', marginBottom: '1rem' }}></div>
            <div className="skeleton-text" style={{ width: '70%', height: '1.6rem', marginBottom: '1rem' }}></div>
            <div className="skeleton-text" style={{ width: '50%', height: '1.6rem', marginBottom: '2rem' }}></div>
            <div className="skeleton-btn" style={{ width: '12rem', height: '4rem', borderRadius: '1.5rem' }}></div>
        </div>
      </div>
    </li>
  );
};

export default SkeletonCard;
