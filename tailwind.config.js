/** @type {import('tailwindcss').Config} */




module.exports = {
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter-Regular", "sans-serif"],
        "inter-bold": ["Inter-Bold", "sans-serif"],
        "inter-24pt-bold": ["Inter-24pt-Bold", "sans-serif"],
        "inter-24pt-BlackItalic": ["Inter-24pt-BlackItalic", "sans-serif"],
        "inter-24pt-BoldItalic": ["Inter-24pt-BoldItalic", "sans-serif"],
        "righteous": ["Righteous", "sans-serif"],
      },
      colors: {
        navy: {
            800: '#1E293B',
            900: '#0F172A',
            950: '#0A1128',
        },
        brand: {
            50: '#EFF6FF',
            100: '#DBEAFE',
            500: '#3B82F6',
            600: '#2563EB',
            700: '#1D4ED8',
        }
        },
        animation: {
            'fade-in-up': 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'scale-in': 'scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'float': 'float 6s ease-in-out infinite',
        },
        keyframes: {
            fadeInUp: {
                '0%': { opacity: '0', transform: 'translateY(16px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            scaleIn: {
                '0%': { opacity: '0', transform: 'scale(0.95)' },
                '100%': { opacity: '1', transform: 'scale(1)' },
            },
            float: {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-10px)' },
            }
        }
    },
  },
  plugins: [],
  darkMode: "class",
};
