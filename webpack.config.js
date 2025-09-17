// const path = require('path');
// const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
//
// const config = {
//     mode: 'production',
//     entry: './src/index.ts',
//     output: {
//         path: path.resolve(__dirname, 'dist'),
//         filename: 'index.js',
//         library: {
//             name: "@ccpp/ccpp-vacuum-ui-lib",
//             type: "umd",
//         },
//         clean: true,
//         globalObject: "this",
//     },
//     externals: [
//         'react',
//         'react-dom',
//         '@omega/icons',
//         '@omega/ui-retail',
//         '@omega/typography'
//     ],
//     plugins: [
//         new ForkTsCheckerWebpackPlugin(),
//         process.env.ANALYZE && new BundleAnalyzerPlugin({
//             analyzerMode: process.env.ANALYZE_SERVER ? 'server' : 'static',
//             openAnalyzer: true
//         })
//     ].filter(Boolean),
//     module: {
//         rules: [
//             {
//                 test: /\.tsx?$/,
//                 use: 'ts-loader',
//                 exclude: /node_modules/,
//             },
//             {
//                 test: /\.svg$/,
//                 issuer: /\.[jt]sx?$/,
//                 use: ['@svgr/webpack'],
//             },
//             {
//                 test: /\.svg$/i,
//                 type: 'asset',
//                 resourceQuery: /url/,
//             },
//         ],
//     },
//     resolve: {
//         extensions: ['.tsx', '.ts', '.jsx', '.js'],
//         alias: {
//             '@/shared': path.resolve(__dirname, 'src/shared'),
//             '@/modules': path.resolve(__dirname, 'src/modules'),
//             '@/services': path.resolve(__dirname, 'src/services'),
//             '@/types': path.resolve(__dirname, 'src/types'),
//         }
//     },
// };
//
// module.exports = config;
//
const path = require('path');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

const config = {
    mode: 'production',
    entry: './src/index.ts',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'index.js',
        library: "@ccpp/ccpp-vacuum-ui-lib",
        clean: true,
        globalObject: "this",
    },
    externals: {
        // React
        'react': {
            commonjs: 'react',
            commonjs2: 'react',
            amd: 'react',
            root: 'React'
        },
        'react-dom': {
            commonjs: 'react-dom',
            commonjs2: 'react-dom',
            amd: 'react-dom',
            root: 'ReactDOM'
        },  'date-fns': {
            commonjs: 'date-fns',
            commonjs2: 'date-fns',
            amd: 'date-fns',
            root: 'dateFns'
        },
        'date-fns/esm': {
            commonjs: 'date-fns/esm',
            commonjs2: 'date-fns/esm',
            amd: 'date-fns/esm',
            root: 'dateFns'
        },
        // Peer dependencies
        '@omega/ui-retail': '@omega/ui-retail',
        '@omega/icons': '@omega/icons',
        'react-redux': 'react-redux',
        'react-router-dom': 'react-router-dom',
        '@reduxjs/toolkit': '@reduxjs/toolkit',
        'axios': 'axios',
        'lodash': 'lodash',
        'qs': 'qs',
        'jwt-decode': 'jwt-decode',
        // Micro-frontend core services
        'mf_1488_core/NavBarService': 'mf_1488_core/NavBarService',
        'mf_1488_core/LayoutService': 'mf_1488_core/LayoutService',
        'mf_1488_core/analytics': 'mf_1488_core/analytics',
        'mf_1488_core/ServiceLocator': 'mf_1488_core/ServiceLocator'
    },
    plugins: [
        new ForkTsCheckerWebpackPlugin(),
        process.env.ANALYZE && new BundleAnalyzerPlugin({
            analyzerMode: process.env.ANALYZE_SERVER ? 'server' : 'static',
            openAnalyzer: true
        })
    ].filter(Boolean),
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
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
    resolve: {
        extensions: ['.tsx', '.ts', '.jsx', '.js'],
        alias: {
            '@/shared': path.resolve(__dirname, 'src/shared'),
            '@/modules': path.resolve(__dirname, 'src/modules'),
            '@/services': path.resolve(__dirname, 'src/services'),
            '@/types': path.resolve(__dirname, 'src/types'),
        }
    },
};

module.exports = config;
