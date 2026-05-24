export const tokens = {
  bg: '#FAFAFA',
  card: '#FFFFFF',
  ink: '#0A0A0A',
  inkSoft: '#52525B',
  soft: '#F0F1F4',
  brand1: '#4F8CFF',
  brand2: '#A26BFA',
  brand3: '#FF8BD1',
  gradient: 'linear-gradient(135deg, #4F8CFF 0%, #A26BFA 50%, #FF8BD1 100%)',
} as const;

export const easing = {
  spring: { damping: 200, stiffness: 100, mass: 0.5 } as const,
  bounce: { damping: 12, stiffness: 100, mass: 0.6 } as const,
};
