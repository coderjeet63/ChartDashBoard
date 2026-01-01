import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        vuexy: {
          bg: '#f8f8f8',       // Light grey background
          card: '#ffffff',     // White card
          primary: '#7367F0',  // Vuexy Purple
          success: '#28C76F',  // Vuexy Green
          info: '#00CFE8',     // Vuexy Blue
          text: '#5e5873'      // Dark Grey text
        }
      }
    },
  },
  plugins: [react() , tailwindcss()],
})


