import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/usuarios': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/categorias': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/cursos': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/modulos': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/aulas': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/matriculas': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/progresso_aulas': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/avaliacoes': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/trilhas': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/trilhas_cursos': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/certificados': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/planos': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/assinaturas': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
      '/pagamentos': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return '/index.html'
        }
      },
    }
  }
})
