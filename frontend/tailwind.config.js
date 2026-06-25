/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#050515",
          darker: "#03000d",
          purple: "#8b5cf6",
          cyan: "#06b6d4",
          pink: "#ec4899",
          green: "#10b981",
          yellow: "#f59e0b",
          gray: "#1e1b4b"
        }
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 10px rgba(139, 92, 246, 0.5), 0 0 20px rgba(6, 182, 212, 0.3)",
        'neon-cyan': "0 0 15px rgba(6, 182, 212, 0.6)",
        'neon-purple': "0 0 15px rgba(139, 92, 246, 0.6)",
        'neon-pink': "0 0 15px rgba(236, 72, 153, 0.6)",
        'neon-green': "0 0 15px rgba(16, 185, 129, 0.6)",
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'laser': 'laser 3s linear infinite',
        'matrix-fade': 'matrixFade 2s ease-out infinite',
        'glow-bounce': 'glowBounce 2s ease-in-out infinite'
      },
      keyframes: {
        laser: {
          '0%': { transform: 'translateY(-10%)', opacity: '0.3' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(110%)', opacity: '0.3' }
        },
        glowBounce: {
          '0%, 100%': { transform: 'translateY(0)', filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.6))' },
          '50%': { transform: 'translateY(-10px)', filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.8))' }
        }
      }
    },
  },
  plugins: [],
}
