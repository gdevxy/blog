import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
	base: '/',
	plugins: [react()],
	resolve: {
		alias: {
			'@': path.resolve(import.meta.dirname, './src'),
			'@components': path.resolve(import.meta.dirname, './src/components'),
			'@hooks': path.resolve(import.meta.dirname, './src/hooks'),
			'@services': path.resolve(import.meta.dirname, './src/services'),
			'@types': path.resolve(import.meta.dirname, './src/types'),
			'@pages': path.resolve(import.meta.dirname, './src/pages'),
		},
	},
	server: {
		open: true,
		port: 3000,
		proxy: {
			'/api': {
				target: 'http://localhost:9000',
				changeOrigin: true,
				rewrite: (path) => path,
			}
		},
	},
	build: {
		outDir: 'dist',
		sourcemap: false,
		rolldownOptions: {
			output: {
				codeSplitting: {
					groups: [
						{
							name: 'vendor',
							test: /node_modules[\\/](react|react-dom|react-router|axios)[\\/]/,
						},
					],
				},
			},
		},
	},
})
