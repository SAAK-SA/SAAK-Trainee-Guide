import type { Config } from 'tailwindcss';

/**
 * SAAK International — interactive redesign tokens.
 * Industrial / editorial aesthetic: large amount of white space, precise
 * alignment, restrained palette (navy, green, dark navy, ivory, pale ice).
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand
        navy: {
          DEFAULT: '#193D70',
          50: '#F2F6FC',
          100: '#DCE6F3',
          200: '#AFC2DF',
          300: '#7F9DC7',
          400: '#4D74AC',
          500: '#2C568F',
          600: '#193D70',
          700: '#132F56',
          800: '#0D213D',
          900: '#07182F', // industrial dark navy
          950: '#040D1C',
        },
        green: {
          DEFAULT: '#05875D',
          50: '#EDF9F4',
          100: '#CFF0E2',
          200: '#A3E0C5',
          300: '#68C9A1',
          400: '#2EA97C',
          500: '#05875D',
          600: '#046D4B',
          700: '#03573C',
          800: '#034530',
          900: '#023424',
        },
        // Neutrals (ivory ground + pale ice)
        ground: {
          DEFAULT: '#FAFAF8',
          50: '#FDFDFC',
          100: '#FAFAF8',
          200: '#F2F5F7', // secondary background
          300: '#E6EBEF',
          400: '#CBD3DB',
          500: '#8F9AA6',
          600: '#5C6672',
          700: '#3B4350',
          800: '#1E2430',
          900: '#0E131C',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Editorial display scale — sized for premium feel
        'display-2xl': ['clamp(3.5rem, 8vw, 7.5rem)',    { lineHeight: '0.95', letterSpacing: '-0.035em', fontWeight: '600' }],
        'display-xl':  ['clamp(2.75rem, 6vw, 5.25rem)',  { lineHeight: '1.02', letterSpacing: '-0.03em',  fontWeight: '600' }],
        display:       ['clamp(2.25rem, 4.5vw, 3.75rem)',{ lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '600' }],
        h1:            ['clamp(1.85rem, 3.2vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '600' }],
        h2:            ['clamp(1.45rem, 2.4vw, 1.85rem)',{ lineHeight: '1.25', letterSpacing: '-0.01em',  fontWeight: '600' }],
        h3:            ['1.15rem',                        { lineHeight: '1.35', letterSpacing: '-0.005em', fontWeight: '600' }],
        lead:          ['clamp(1.1rem, 1.3vw, 1.3rem)',  { lineHeight: '1.6', letterSpacing: '0em' }],
        body:          ['1.0625rem',                      { lineHeight: '1.75' }],
        small:         ['0.9375rem',                      { lineHeight: '1.6' }],
        label:         ['0.8125rem',                      { lineHeight: '1.35', letterSpacing: '0.16em', fontWeight: '600' }],
      },
      spacing: {
        gutter: 'var(--space-gutter)',
        chapter: 'var(--space-chapter)',
      },
      maxWidth: {
        shell: '1440px',
        reading: '68ch',
        prose: '62ch',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        pill: '999px',
      },
      boxShadow: {
        sheet: '0 1px 2px rgba(7,24,47,0.04), 0 18px 48px -24px rgba(7,24,47,0.18)',
        rim:   '0 0 0 1px rgba(7,24,47,0.08)',
        crisp: '0 20px 40px -24px rgba(7,24,47,0.28)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.19, 1, 0.22, 1)',
        quartet:   'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        fast: '220ms',
        base: '420ms',
        slow: '820ms',
      },
      keyframes: {
        'hair-draw': {
          '0%':   { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'hair-draw': 'hair-draw 1.6s cubic-bezier(0.19, 1, 0.22, 1) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
