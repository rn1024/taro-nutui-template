import path from 'path'
import { defineConfig } from '@tarojs/cli'
import devConfig from './dev'
import prodConfig from './prod'

// https://taro-docs.jd.com/docs/next/config
export default defineConfig(async (merge) => {
  const baseConfig = {
    projectName: 'auto-cargo-taro',
    date: '2024-12-13',
    designWidth: 750,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      828: 1.81 / 2,
      375: 2 / 1
    },
    sourceRoot: 'src',
    outputRoot: 'dist',
    plugins: [
      '@tarojs/plugin-framework-react'
    ],
    defineConstants: {
    },
    copy: {
      patterns: [
      ],
      options: {
      }
    },
    framework: 'react',
    compiler: 'webpack5',
    cache: {
      enable: false // Webpack 持久化缓存配置，建议开启。默认配置请参考：https://docs.taro.zone/docs/config-detail#cache
    },
    mini: {
      sass: {
        resource: [
          path.resolve(__dirname, '..', 'src/styles/variables.scss'),
          path.resolve(__dirname, '..', 'src/styles/mixins.scss')
        ],
        data: `@import "@nutui/nutui-react-taro/dist/styles/variables.scss";`
      },
      postcss: {
        pxtransform: {
          enable: true,
          config: {
            selectorBlackList: ['nut-']
          }
        },
        url: {
          enable: true,
          config: {
            limit: 1024 // 设定转换尺寸上限
          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
      compile: {
        include: [path.resolve(__dirname, '..', 'node_modules/@nutui')]
      },
      webpackChain (chain) {
        chain.resolve.alias
          .set('@/components', path.resolve(__dirname, '..', 'src/components'))
          .set('@/utils', path.resolve(__dirname, '..', 'src/utils'))
          .set('@/services', path.resolve(__dirname, '..', 'src/services'))
          .set('@/hooks', path.resolve(__dirname, '..', 'src/hooks'))
          .set('@/stores', path.resolve(__dirname, '..', 'src/stores'))
          .set('@/constants', path.resolve(__dirname, '..', 'src/constants'))
          .set('@/assets', path.resolve(__dirname, '..', 'src/assets'))
          .set('@/styles', path.resolve(__dirname, '..', 'src/styles'))
          .set('@/package', path.resolve(__dirname, '..', 'package.json'))
          .set('@/project', path.resolve(__dirname, '..', 'project.config.json'))
      }
    },
    h5: {
      publicPath: '/',
      staticDirectory: 'static',
      output: {
        filename: 'js/[name].[hash:8].js',
        chunkFilename: 'js/[name].[chunkhash:8].js'
      },
      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css'
      },
      sass: {
        resource: [
          path.resolve(__dirname, '..', 'src/styles/variables.scss'),
          path.resolve(__dirname, '..', 'src/styles/mixins.scss')
        ],
        data: `@import "@nutui/nutui-react-taro/dist/styles/variables.scss";`
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {
          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
      compile: {
        include: [path.resolve(__dirname, '..', 'node_modules/@nutui')]
      },
      webpackChain (chain) {
        chain.resolve.alias
          .set('@/components', path.resolve(__dirname, '..', 'src/components'))
          .set('@/utils', path.resolve(__dirname, '..', 'src/utils'))
          .set('@/services', path.resolve(__dirname, '..', 'src/services'))
          .set('@/hooks', path.resolve(__dirname, '..', 'src/hooks'))
          .set('@/stores', path.resolve(__dirname, '..', 'src/stores'))
          .set('@/constants', path.resolve(__dirname, '..', 'src/constants'))
          .set('@/assets', path.resolve(__dirname, '..', 'src/assets'))
          .set('@/styles', path.resolve(__dirname, '..', 'src/styles'))
          .set('@/package', path.resolve(__dirname, '..', 'package.json'))
          .set('@/project', path.resolve(__dirname, '..', 'project.config.json'))
      }
    },
    rn: {
      appName: 'taroDemo',
      postcss: {
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        }
      }
    }
  }
  if (process.env.NODE_ENV === 'development') {
    // 开发时合并开发环境的配置
    return merge({}, baseConfig, devConfig)
  }
  // 生产时合并生产环境的配置
  return merge({}, baseConfig, prodConfig)
})