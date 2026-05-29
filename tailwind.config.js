/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Time OS Design System
        'void': '#080810',
        'deep': '#0d0d1a',
        'surface': '#111120',
        'layer': '#161628',
        'glass': 'rgba(255,255,255,0.04)',
        'glass-md': 'rgba(255,255,255,0.08)',
        'glass-lg': 'rgba(255,255,255,0.12)',
        'border-dim': 'rgba(255,255,255,0.06)',
        'border-soft': 'rgba(255,255,255,0.10)',
        'border-mid': 'rgba(255,255,255,0.16)',
        // Accent colors
        'pulse': '#6B7FFF',       // primary blue-purple
        'pulse-dim': 'rgba(107,127,255,0.15)',
        'pulse-glow': 'rgba(107,127,255,0.3)',
        'aurora': '#A78BFA',      // soft purple
        'aurora-dim': 'rgba(167,139,250,0.15)',
        'mint': '#34D399',        // soft teal/mint
        'mint-dim': 'rgba(52,211,153,0.15)',
        'amber': '#FBBF24',       // warm amber
        'amber-dim': 'rgba(251,191,36,0.12)',
        'rose': '#FB7185',        // soft rose
        'rose-dim': 'rgba(251,113,133,0.15)',
        // Soft hold special
        'hold': 'rgba(107,127,255,0.08)',
        'hold-border': 'rgba(107,127,255,0.25)',
        // Text
        'text-primary': 'rgba(255,255,255,0.92)',
        'text-secondary': 'rgba(255,255,255,0.52)',
        'text-dim': 'rgba(255,255,255,0.28)',
        'text-ghost': 'rgba(255,255,255,0.14)',
      },
      fontFamily: {
        'display': ['-apple-system', 'SF Pro Display', 'Inter', 'system-ui', 'sans-serif'],
        'body': ['-apple-system', 'SF Pro Text', 'Inter', 'system-ui', 'sans-serif'],
        'mono': ['SF Mono', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'hero': ['48px', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '300' }],
        'title': ['28px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '300' }],
        'heading': ['20px', { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '400' }],
        'subheading': ['15px', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '500' }],
        'body': ['14px', { lineHeight: '1.5', letterSpacing: '-0.005em' }],
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0.01em' }],
        'label': ['11px', { lineHeight: '1.3', letterSpacing: '0.06em', fontWeight: '500' }],
        'micro': ['10px', { lineHeight: '1.3', letterSpacing: '0.08em', fontWeight: '600' }],
      },
      backdropBlur: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
        '2xl': '64px',
      },
      boxShadow: {
        'glow-pulse': '0 0 20px rgba(107,127,255,0.25), 0 0 60px rgba(107,127,255,0.1)',
        'glow-mint': '0 0 20px rgba(52,211,153,0.2)',
        'glow-aurora': '0 0 20px rgba(167,139,250,0.2)',
        'card': '0 1px 0 rgba(255,255,255,0.04), 0 4px 16px rgba(0,0,0,0.4)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.5)',
        'modal': '0 0 0 1px rgba(255,255,255,0.06), 0 24px 64px rgba(0,0,0,0.8)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.3s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'scan': 'scan 3s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(107,127,255,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(107,127,255,0.35)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scan: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleX(0.8)' },
          '50%': { opacity: '0.8', transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
}
