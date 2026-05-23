import React from 'react';

type Props = {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export const PhoneFrame: React.FC<Props> = ({ children, style }) => {
  return (
    <div
      style={{
        width: 540,
        height: 1100,
        borderRadius: 70,
        background: '#0A0A0A',
        padding: 14,
        boxShadow:
          '0 60px 120px -40px rgba(15,23,42,0.35), inset 0 0 0 1.5px rgba(255,255,255,0.06)',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 58,
          background: 'linear-gradient(180deg,#FAFAFA 0%,#F0F1F4 100%)',
          overflow: 'hidden',
        }}
      >
        {/* status bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            padding: '24px 36px 0',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 20,
            fontWeight: 600,
            color: '#0A0A0A',
          }}
        >
          <span>9:41</span>
          <span style={{ letterSpacing: 4 }}>●●●●</span>
        </div>
        {/* notch */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 140,
            height: 32,
            borderRadius: 18,
            background: '#0A0A0A',
          }}
        />
        {/* content */}
        <div style={{ position: 'absolute', inset: 0, paddingTop: 90 }}>{children}</div>
        {/* home indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 160,
            height: 6,
            borderRadius: 3,
            background: '#0A0A0A',
          }}
        />
      </div>
    </div>
  );
};
