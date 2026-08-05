import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#07101f',
        panel: 'rgba(11, 18, 34, 0.78)',
        panelStrong: 'rgba(15, 24, 44, 0.94)',
        border: 'rgba(143, 164, 199, 0.18)',
        text: '#eaf0ff',
        muted: '#94a6c4',
        success: '#3fe39d',
        warn: '#ffcd6a',
        danger: '#ff6f86',
        info: '#77b7ff',
      },
      borderRadius: {
        xl: '28px',
        lg: '22px',
        md: '16px',
      },
      boxShadow: {
        glow: '0 32px 80px rgba(0, 0, 0, 0.38)',
      },
      fontFamily: {
        sans: ['var(--font-ibm-plex-sans)', 'sans-serif'],
        display: ['var(--font-sora)', 'sans-serif'],
      },
      backgroundImage: {
        'grid-fine': 'linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
