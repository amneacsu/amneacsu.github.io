import { rspack } from '@rspack/core';
import path from 'path';

export default {
  entry: path.join(import.meta.dirname, 'src', 'index.ts'),
  experiments: {
    css: true,
  },
  output: {
    clean: true,
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: path.join('src', 'index.html'),
    }),
    new rspack.CopyRspackPlugin({
      patterns: [
        { from: path.join('src', 'images'), to: 'images' },
      ],
    }),
  ],
  module: {
    rules: [
      {
        test: /\.(png|gif)$/,
        type: 'asset/resource'
      },
      {
        test: /\.ts$/,
        use: {
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
              },
            },
          },
        },
        type: 'javascript/auto',
      },
    ],
  },
};
