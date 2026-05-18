import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			fonts: path.resolve(__dirname, './src/fonts'),
			src: path.resolve(__dirname, './src'),
			components: path.resolve(__dirname, './src/components'),
		},
	},
	css: {
		modules: {
			generateScopedName: '[name]__[local]__[hash:base64:5]',
		},
		preprocessorOptions: {
			scss: {
				api: 'modern',
			},
		},
	},
	build: {
		outDir: 'dist',
		assetsDir: 'static',
	},
});
