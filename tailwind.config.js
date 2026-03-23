export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian:     '#0A0A0A',
        charcoal:     '#141414',
        graphite:     '#1E1E1E',
        ivory:        '#FAFAF8',
        linen:        '#F2EFE9',
        ash:          '#E8E4DC',
        gold:         '#C8A96E',
        'ink-dark':   '#F0EDE8',
        'ink-light':  '#1A1A1A',
        'muted-dark': '#6B6560',
        'muted-light':'#8A847C',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

