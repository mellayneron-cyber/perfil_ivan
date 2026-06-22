/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        // OKLCH-derived palette: copper-red + verdigris (anti-AI-default)
        ink: '#0A0A0A',
        paper: '#F5F1E8',     // Warm off-white, not cream
        copper: '#C8451A',    // Refined copper-red (was orange)
        verdigris: '#5A6B47', // Aged patina green (was moss)
        rust: '#8B3A1A',      // Deeper accent
        bone: '#E8E2D4',      // Soft warm gray
        parchment: '#F0EAD9'  // Vintage paper
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))'
      },
      maxWidth: {
        'prose': '68ch'  // Body text cap per impeccable rule
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',  // within 300ms ceiling
        'slow': '280ms'
      }
    }
  }
};
