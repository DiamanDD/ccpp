const path = require('path');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  mode: 'production',
  entry: './src/index.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'index.js',
    library: '@vtb/ccpp-common-lib-ui',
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
    },
    {
      '@omega/ui-retail': '@omega/ui-retail',
      '@omega/icons': '@omega/icons',
      'react-redux': 'react-redux',
      'react-router-dom': 'react-router-dom',
    },
    function ({ context, request }, callback) {
      // Игнорируем модули, начинающиеся с mf_1488_core
      if (/^mf_1488_core\//.test(request)) {
        return callback(null, {
          commonjs: request,
          commonjs2: request,
          amd: request,
          root: request, // используем полный запрос как имя глобальной переменной
        });
      }
      callback();
    },
  ],
};
