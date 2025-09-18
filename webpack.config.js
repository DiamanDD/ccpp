const path = require('path');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  mode: 'production',
  entry: './src/index.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'index.js',
    library: '@ccpp/ccpp-vacuum-ui-lib',
    libraryTarget: 'umd',
    globalObject: 'this',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
        },
      },
      {
        test: /\.svg$/,
        issuer: /\.[jt]sx?$/,
        use: ['@svgr/webpack'],
      },
      {
        test: /\.svg$/i,
        type: 'asset',
        resourceQuery: /url/,
      },
    ],
  },
  plugins: [
    new ForkTsCheckerWebpackPlugin(),
    process.env.ANALYZE &&
      new BundleAnalyzerPlugin({
        analyzerMode: process.env.ANALYZE_SERVER ? 'server' : 'static',
        openAnalyzer: true,
      }),
  ].filter(Boolean),
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@/shared': path.resolve(__dirname, 'src/shared'),
      '@/modules': path.resolve(__dirname, 'src/modules'),
      '@/services': path.resolve(__dirname, 'src/services'),
      '@/types': path.resolve(__dirname, 'src/types'),
    },
  },
  externals: [
    {
      react: {
        commonjs: 'react',
        commonjs2: 'react',
        amd: 'react',
        root: 'React',
      },
      'react-dom': {
        commonjs: 'react-dom',
        commonjs2: 'react-dom',
        amd: 'react-dom',
        root: 'ReactDOM',
      },
      '@omega/ui-retail': {
        commonjs: '@omega/ui-retail',
        commonjs2: '@omega/ui-retail',
        amd: '@omega/ui-retail',
        root: '@omega/ui-retail',
      },
      '@omega/icons': {
        commonjs: '@omega/icons',
        commonjs2: '@omega/icons',
        amd: '@omega/icons',
        root: '@omega/icons',
      },
      'react-redux': {
        commonjs: 'react-redux',
        commonjs2: 'react-redux',
        amd: 'react-redux',
        root: 'ReactRedux',
      },
      'react-router-dom': {
        commonjs: 'react-router-dom',
        commonjs2: 'react-router-dom',
        amd: 'react-router-dom',
        root: 'ReactRouterDOM',
      },
    },
    function ({ request }, callback) {
      // Внешние зависимости mf_1488_core/*
      if (/^mf_1488_core\//.test(request)) {
        return callback(null, {
          commonjs: request,
          commonjs2: request,
          amd: request,
          root: request,
        });
      }
      callback();
    },
  ],
};
