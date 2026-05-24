import React from 'react';
import { brand } from '../../../lib/content';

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
        background: brand.colors.ink,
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
          background: `linear-gradient(180deg, ${brand.colors.paper} 0%, ${brand.colors.soft} 100%)`,
          overflow: 'hidden',
        }}
      >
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
            color: brand.colors.ink,
          }}
        >
          <span>9:41</span>
          <span style={{ letterSpacing: 4 }}>●●●●</span>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 140,
            height: 32,
            borderRadius: 18,
            background: brand.colors.ink,
          }}
        />
        <div style={{ position: 'absolute', inset: 0, paddingTop: 90 }}>{children}</div>
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 160,
            height: 6,
            borderRadius: 3,
            background: brand.colors.ink,
          }}
        />
      </div>
    </div>
  );
};
