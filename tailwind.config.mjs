import defaultTheme from 'tailwindcss/defaultTheme'
/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
				playfair: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
			colors: {
				"primary": "#E70D2E",
				"emerald": {
					50: "#ecfdf5",
					100: "#d1fae5",
					200: "#a7f3d0",
					300: "#6ee7b7",
					400: "#34d399",
					500: "#10b981",
					600: "#059669",
					700: "#047857",
					800: "#065f46",
					900: "#064e3b",
				},
				"sage": {
					50: "#f6f7f6",
					100: "#e3e7e3",
					200: "#c7d2c7",
					300: "#a3b5a3",
					400: "#7a927a",
					500: "#5c7a5c",
					600: "#486148",
					700: "#3a4e3a",
					800: "#2f3f2f",
					900: "#283428",
				},
				"forest": {
					50: "#f0f4f0",
					100: "#dce7dc",
					200: "#bad0ba",
					300: "#92b292",
					400: "#6b926b",
					500: "#4f7a4f",
					600: "#3d603d",
					700: "#324d32",
					800: "#2a3f2a",
					900: "#243524",
				}
			},
		},
	},
	plugins: [],
}
