/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.{html,js}", 
    "./static/**/*.{html,js}",
    "./*.py",
    "./templates/**/*.py"
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'hsl(200 40% 96%)',
          dark: 'hsl(200 20% 10%)',
        },
        foreground: {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        card: {
          DEFAULT: 'hsl(0 0% 100%)',
          dark: 'hsl(200 15% 15%)',
        },
        'card-foreground': {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        popover: {
          DEFAULT: 'hsl(0 0% 100%)',
          dark: 'hsl(200 15% 15%)',
        },
        'popover-foreground': {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        primary: 'hsl(169 71% 45%)',
        'primary-foreground': 'hsl(0 0% 100%)',
        secondary: {
          DEFAULT: 'hsl(200 40% 96%)',
          dark: 'hsl(200 15% 25%)',
        },
        'secondary-foreground': {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        muted: {
          DEFAULT: 'hsl(200 15% 60%)',
          dark: 'hsl(200 10% 40%)',
        },
        'muted-foreground': {
          DEFAULT: 'hsl(200 10% 40%)',
          dark: 'hsl(200 15% 60%)',
        },
        accent: 'hsl(169 71% 45%)',
        'accent-foreground': 'hsl(0 0% 100%)',
        destructive: {
          DEFAULT: 'hsl(0 84.2% 60.2%)',
          dark: 'hsl(0 62.8% 30.6%)',
        },
        'destructive-foreground': {
          DEFAULT: 'hsl(0 0% 98%)',
          dark: 'hsl(0 0% 98%)',
        },
        border: {
          DEFAULT: 'hsl(200 30% 85%)',
          dark: 'hsl(200 15% 25%)',
        },
        input: {
          DEFAULT: 'hsl(200 30% 85%)',
          dark: 'hsl(200 15% 25%)',
        },
        ring: 'hsl(169 71% 45%)',
        'chart-1': 'hsl(169 71% 45%)',
        'chart-2': 'hsl(160 60% 45%)',
        'chart-3': 'hsl(30 80% 55%)',
        'chart-4': 'hsl(280 65% 60%)',
        'chart-5': 'hsl(340 75% 55%)',
        sidebar: {
          DEFAULT: 'hsl(200 40% 96%)',
          dark: 'hsl(200 15% 15%)',
        },
        'sidebar-foreground': {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        'sidebar-primary': 'hsl(169 71% 45%)',
        'sidebar-primary-foreground': 'hsl(0 0% 100%)',
        'sidebar-accent': {
          DEFAULT: 'hsl(200 40% 96%)',
          dark: 'hsl(200 15% 25%)',
        },
        'sidebar-accent-foreground': {
          DEFAULT: 'hsl(200 20% 15%)',
          dark: 'hsl(200 30% 95%)',
        },
        'sidebar-border': {
          DEFAULT: 'hsl(200 30% 85%)',
          dark: 'hsl(200 15% 25%)',
        },
        'sidebar-ring': 'hsl(169 71% 45%)',
      },
      borderRadius: {
        DEFAULT: '0.6rem',
        sm: '0.4rem',
        md: '0.5rem',
        lg: '0.6rem',
        xl: '1rem',
      }
    },
  },
  plugins: []
}