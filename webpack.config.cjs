const fs = require('node:fs');
const path = require('node:path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { VueLoaderPlugin } = require('vue-loader');

module.exports = {
    entry: ['./resources/assets/sass/app.scss', './resources/assets/js/app.js'],
    output: {
        path: path.resolve(__dirname, 'public'),
        filename: 'js/app.js'
    },
    resolve: { alias: { vue$: 'vue/dist/vue.common.js' } },
    module: {
        rules: [
            { test: /\.vue$/, loader: 'vue-loader' },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    { loader: 'css-loader', options: { url: false } },
                    { loader: 'sass-loader', options: { sassOptions: { loadPaths: [__dirname] } } }
                ]
            }
        ]
    },
    plugins: [
        new VueLoaderPlugin(),
        new MiniCssExtractPlugin({ filename: 'css/app.css' }),
        compiler => {
            compiler.hooks.afterEmit.tap('BootstrapFonts', () => {
                fs.cpSync(
                    path.resolve(__dirname, 'node_modules/bootstrap-sass/assets/fonts/bootstrap'),
                    path.resolve(__dirname, 'public/fonts/bootstrap'),
                    { recursive: true }
                );
            });
        }
    ]
};
