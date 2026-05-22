// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Use the data-theme="dark" attribute so Tailwind's dark: variant
  // maps to [data-html-theme="dark"] — but we'll rely on CSS vars
  // for most theming. Keeping class strategy for any dark: utilities.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Expose CSS vars as Tailwind tokens for convenience
        'theme-bg':        'var(--color-background)',
        'theme-surface':   'var(--color-surface)',
        'theme-surface-alt':'var(--color-surface-alt)',
        'theme-text':      'var(--color-text-primary)',
        'theme-muted':     'var(--color-text-muted)',
        'theme-secondary-text': 'var(--color-text-secondary)',
        'theme-primary':   'var(--color-primary)',
        'theme-primary-hover': 'var(--color-primary-hover)',
        'theme-primary-light': 'var(--color-primary-light)',
        'theme-border':    'var(--color-border)',
        'theme-glow':      'var(--color-glow)',
        'theme-glass-bg':  'var(--color-glass-bg)',
        'theme-glass-text':'var(--color-glass-text)',
      },
      keyframes: {
        blob: {
          '0%':   { transform: 'scale(1)' },
          '33%':  { transform: 'scale(1.2)' },
          '66%':  { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      backgroundImage: {
        'skills-gradient': 'linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%)',
      },
    },
  },
  plugins: [],
};
