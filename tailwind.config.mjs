import tailwindcssAnimate from 'tailwindcss-animate'
// import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  plugins: [tailwindcssAnimate],
  prefix: '',
  safelist: [
    'lg:col-span-4',
    'lg:col-span-6',
    'lg:col-span-8',
    'lg:col-span-12',
    'border-border',
    'bg-card',
    'border-error',
    'bg-error/30',
    'border-success',
    'bg-success/30',
    'border-warning',
    'bg-warning/30',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        '2xl': '2rem',
        DEFAULT: '1rem',
        lg: '2rem',
        md: '2rem',
        sm: '1rem',
        xl: '2rem',
      },
      screens: {
        '2xl': '1535px',
        lg: '1023px',
        md: '767px',
        sm: '580px',
        xl: '1279px',
        SHD: '1439px',
      },
    },
    screens: {
      '360x': '359px',
      xxs: '361px',
      xs: '376px',
      '390x': '389px',
      '425x': '425px',
      landscape500: { raw: '(max-height: 500px) and (orientation: landscape)' },
      sm: '540px',
      md: '768px',
      '768x': {
        raw: '(max-height: 1440px) and (min-width: 768px) and (orientation: portrait)',
      },
      'big-tablet': {
        raw: '(min-width: 1023px) and (orientation: portrait)',
      },
      lg: '1024px',
      xl: '1280px',
      midxl: '1440px',
      '2xl': '1536px',
      '3xl': '1720px',
      SHD: {
        raw: '(max-height: 700px) and (min-width: 1280px) and (orientation: landscape)',
      },
      SHD2: {
        raw: '(max-height: 659px) and (min-width: 1280px) and (orientation: landscape)',
      },
      SHD3: {
        raw: '(max-height: 750px) and (min-width: 1280px) and (orientation: landscape)',
      },
      SHD4: {
        raw: '(max-height: 700px) and (min-width: 1180px) and (orientation: landscape)',
      },
      xxl: '1920px',
    },
    extend: {
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        background: 'hsl(var(--background))',
        border: 'hsla(var(--border))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        foreground: 'hsl(var(--foreground))',
        input: 'hsl(var(--input))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        ring: 'hsl(var(--ring))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        success: 'hsl(var(--success))',
        error: 'hsl(var(--error))',
        warning: 'hsl(var(--warning))',
        // Your App Colors
        primaryYellow: '#FEBD03',
        primaryWhite: '#fdf8f5',
        primaryOrange: '#f29d7e',
        primaryCardGreen: '#aacbb4',
        primaryText: '#43382F',
        primaryGreen: '#9ac1a6',
        primaryBrown: '#43382F',
        primaryCream: '#e2ddd1',
      },
      fontFamily: {
        mono: ['var(--font-geist-mono)'],
        sans: ['var(--font-geist-sans)'],
        'canela-medium': ['canela-medium'],
        'canela-bold': ['Canela-bold'],
        'canela-regular': ['Canela-regular'],
        'calibre-regular': ['Calibre-regular'],
        'calibre-medium': ['Calibre-medium'],
        'calibre-semibold': ['Calibre-semibold'],
        'baysoir-regular': ['Baysoir-regular'],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
    },
  },
}

export default config
