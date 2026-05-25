import React from 'react';
import brandCardImg from '../assets/banners/Waalaicard.png';
import WaalaiText from './WaalaiText';

const BrandCardBanner = () => {
  return (
    <section style={{
      width: '100%',
      backgroundColor: 'white',
      padding: '40px 0',
      overflow: 'hidden',
      borderTop: '1px solid rgba(0,0,0,0.05)'
    }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '40px'
        }}>
          {/* Visiting Card Image Centered */}
          <div style={{ 
            width: '100%',
            maxWidth: '650px',
            display: 'flex', 
            justifyContent: 'center',
            position: 'relative'
          }}>
            {/* Decorative background glow */}
            <div style={{
              position: 'absolute',
              width: '120%',
              height: '120%',
              background: 'radial-gradient(circle, rgba(118,184,42,0.08) 0%, rgba(118,184,42,0) 70%)',
              zIndex: 0
            }} />
            
            <img
              src={brandCardImg}
              alt="Waalai Brand Card"
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1,
                borderRadius: '24px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                transition: 'transform 0.5s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandCardBanner;
