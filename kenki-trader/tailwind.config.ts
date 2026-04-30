import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			navy: {
  				'50': '#eef2f9',
  				'100': '#d6e0f0',
  				'200': '#adc1e1',
  				'300': '#84a2d2',
  				'400': '#5b83c3',
  				'500': '#3264b4',
  				'600': '#1a4a8c',
  				'700': '#0d3166',
  				'800': '#061e40',
  				'900': '#040a13',
  				'950': '#02050A'
  			},
  			gold: {
  				'50': '#fbf8eb',
  				'100': '#f5ecce',
  				'200': '#ead592',
  				'300': '#deb84d',
  				'400': '#d59e24',
  				'500': '#c28116',
  				'600': '#a76011',
  				'700': '#854212',
  				'800': '#713615',
  				'900': '#5f2c15',
  				'950': '#381408'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))'
  		},
  		fontFamily: {
  			sans: [
  				'var(--font-inter)',
  				...fontFamily.sans
  			],
  			display: [
  				'var(--font-outfit)',
  				...fontFamily.sans
  			]
  		},
  		fontSize: {
  			'display-2xl': [
  				'4.5rem',
  				{
  					lineHeight: '5rem',
  					letterSpacing: '-0.02em',
  					fontWeight: '700'
  				}
  			],
  			'display-xl': [
  				'3.75rem',
  				{
  					lineHeight: '4.25rem',
  					letterSpacing: '-0.02em',
  					fontWeight: '700'
  				}
  			],
  			'display-lg': [
  				'3rem',
  				{
  					lineHeight: '3.5rem',
  					letterSpacing: '-0.01em',
  					fontWeight: '700'
  				}
  			],
  			'display-md': [
  				'2.25rem',
  				{
  					lineHeight: '2.75rem',
  					letterSpacing: '-0.01em',
  					fontWeight: '700'
  				}
  			],
  			'display-sm': [
  				'1.875rem',
  				{
  					lineHeight: '2.25rem',
  					fontWeight: '600'
  				}
  			],
  			'display-xs': [
  				'1.5rem',
  				{
  					lineHeight: '2rem',
  					fontWeight: '600'
  				}
  			]
  		},
  		spacing: {
  			'4.5': '1.125rem',
  			'13': '3.25rem',
  			'15': '3.75rem',
  			'18': '4.5rem',
  			'22': '5.5rem',
  			'26': '6.5rem',
  			'30': '7.5rem',
  			'128': '32rem',
  			'144': '36rem'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)',
  			'4xl': '2rem'
  		},
  		boxShadow: {
  			card: '0 4px 20px rgba(0,0,0,0.05), 0 0 1px rgba(0,0,0,0.1)',
  			'card-hover': '0 12px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08), 0 0 1px rgba(0,0,0,0.1)',
  			'navy-glow': '0 0 40px rgba(4,10,19,0.5)',
  			'amber-glow': '0 0 20px rgba(245,158,11,0.3)',
  			'gold-glow': '0 0 30px rgba(213,158,36,0.35)',
  			'elegant-glow': '0 8px 30px rgba(0,0,0,0.4)',
  			'inner-top': 'inset 0 2px 4px rgba(255,255,255,0.06)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			},
  			'fade-in-up': {
  				'0%': { opacity: '0', transform: 'translateY(24px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' }
  			},
  			'fade-in': {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' }
  			},
  			'slide-in-left': {
  				'0%': { opacity: '0', transform: 'translateX(-24px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			shimmer: {
  				'0%': { backgroundPosition: '-1000px 0' },
  				'100%': { backgroundPosition: '1000px 0' }
  			},
  			float: {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-12px)' }
  			},
  			'brand-scroll': {
  				'0%': { transform: 'translateX(0)' },
  				'100%': { transform: 'translateX(-50%)' }
  			},
  			'count-up': {
  				'0%': { opacity: '0', transform: 'translateY(8px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' }
  			},
  			reveal: {
  				'0%': { opacity: '0', transform: 'translateY(30px) scale(0.98)' },
  				'100%': { opacity: '1', transform: 'translateY(0) scale(1)' }
  			},
  			'pulse-glow': {
  				'0%, 100%': { opacity: '1', transform: 'scale(1)' },
  				'50%': { opacity: '0.6', transform: 'scale(1.05)' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-in-up': 'fade-in-up 0.5s ease-out',
  			'fade-in': 'fade-in 0.3s ease-out',
  			'slide-in-left': 'slide-in-left 0.4s ease-out',
  			shimmer: 'shimmer 2s linear infinite',
  			float: 'float 6s ease-in-out infinite',
  			'brand-scroll': 'brand-scroll 30s linear infinite',
  			'count-up': 'count-up 0.5s ease-out',
  			reveal: 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  			'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
  		},
  		backgroundImage: {
  			'hero-gradient': 'linear-gradient(145deg, #02050A 0%, #040a13 40%, #06152a 100%)',
  			'hero-mesh': 'radial-gradient(at 0% 0%, rgba(213, 158, 36, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(10, 22, 40, 0.8) 0px, transparent 50%)',
  			'card-gradient': 'linear-gradient(180deg, transparent 50%, rgba(2, 5, 10, 0.95) 100%)',
  			'amber-gradient': 'linear-gradient(135deg, #F59E0B, #D97706)',
  			'gold-gradient': 'linear-gradient(135deg, #deb84d 0%, #a76011 100%)',
  			'shimmer-gradient': 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
  			'cta-gradient': 'linear-gradient(135deg, #02050A 0%, #0d3166 60%, #1a4a8c 100%)',
  			'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)'
  		},
  		screens: {
  			xs: '480px',
  			'3xl': '1920px'
  		},
  		zIndex: {
  			header: '100',
  			modal: '200',
  			toast: '300',
  			overlay: '150'
  		}
  	}
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
