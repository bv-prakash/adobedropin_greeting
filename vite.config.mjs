import baseConfig from './node_modules/@adobe-commerce/elsie/config/vite.mjs';
import path from 'path';

baseConfig.build.rollupOptions.input.index = path.resolve(process.cwd(), './src/index.ts');
baseConfig.build.rollupOptions.input['containers/Greeting/index'] = path.resolve(process.cwd(), './src/containers/Greeting/index.ts');

export default baseConfig;
