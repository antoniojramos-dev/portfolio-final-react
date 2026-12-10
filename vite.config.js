import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = nome do repositório no GitHub
export default defineConfig({ plugins: [react()], base: '/portfolio-final/' })
