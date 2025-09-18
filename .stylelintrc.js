module.exports = {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-standard-scss'
  ],
  plugins: [
    'stylelint-order',
    'stylelint-scss'
  ],
  rules: {
    // 颜色值使用小写
    'color-hex-case': 'lower',
    // 颜色值缩写
    'color-hex-length': 'short',
    // 使用颜色名称
    'color-named': 'never',
    // 禁止重复的字体名称
    'font-family-no-duplicate-names': true,
    // 字体名称使用引号
    'font-family-name-quotes': 'always-where-recommended',
    // 函数名称小写
    'function-name-case': 'lower',
    // url使用引号
    'function-url-quotes': 'always',
    // 数字的最大精度
    'number-max-precision': 4,
    // 字符串使用单引号
    'string-quotes': 'single',
    // 时间值不能为0
    'time-min-milliseconds': 100,
    // 单位小写
    'unit-case': 'lower',
    // 关键字值小写
    'value-keyword-case': 'lower',
    // 禁止 !important
    'declaration-no-important': true,
    // 属性小写
    'property-case': 'lower',
    // 选择器类型小写
    'selector-type-case': 'lower',
    // 选择器伪类小写
    'selector-pseudo-class-case': 'lower',
    // 选择器伪元素小写
    'selector-pseudo-element-case': 'lower',
    // 媒体特性名称小写
    'media-feature-name-case': 'lower',
    // at规则名称小写
    'at-rule-name-case': 'lower',
    // 缩进
    'indentation': 2,
    // 行末无空格
    'no-eol-whitespace': true,
    // 文件末尾空行
    'no-missing-end-of-source-newline': true,
    // 选择器列表的逗号后换行
    'selector-list-comma-newline-after': 'always',
    // 规则之间空行
    'rule-empty-line-before': ['always', {
      except: ['first-nested'],
      ignore: ['after-comment']
    }],
    // 块的闭括号后空行
    'block-closing-brace-newline-after': 'always',
    // 声明冒号后空格
    'declaration-colon-space-after': 'always',
    // 声明冒号前无空格
    'declaration-colon-space-before': 'never',
    // 块的开括号前空格
    'block-opening-brace-space-before': 'always',
    // 属性顺序
    'order/properties-order': [
      // 定位
      'position',
      'top',
      'right',
      'bottom',
      'left',
      'z-index',
      // 盒模型
      'display',
      'float',
      'width',
      'height',
      'max-width',
      'max-height',
      'min-width',
      'min-height',
      'margin',
      'margin-top',
      'margin-right',
      'margin-bottom',
      'margin-left',
      'padding',
      'padding-top',
      'padding-right',
      'padding-bottom',
      'padding-left',
      'overflow',
      'overflow-x',
      'overflow-y',
      // 文字
      'color',
      'font',
      'font-family',
      'font-size',
      'font-weight',
      'line-height',
      'text-align',
      'text-decoration',
      'text-overflow',
      'white-space',
      'word-break',
      // 背景
      'background',
      'background-color',
      'background-image',
      'background-repeat',
      'background-position',
      'background-size',
      // 边框
      'border',
      'border-top',
      'border-right',
      'border-bottom',
      'border-left',
      'border-radius',
      'border-color',
      'border-width',
      'border-style',
      // 其他
      'opacity',
      'cursor',
      'transform',
      'transition',
      'animation'
    ],
    // 忽略某些文件
    'selector-class-pattern': null,
    'selector-id-pattern': null,
    // 允许空源文件
    'no-empty-source': null,
    // 允许未知的伪类选择器（兼容小程序）
    'selector-pseudo-class-no-unknown': [true, {
      ignorePseudoClasses: ['export', 'global']
    }],
    // 允许未知的伪元素选择器（兼容小程序）
    'selector-pseudo-element-no-unknown': [true, {
      ignorePseudoElements: ['v-deep']
    }],
    // 允许未知的 at 规则（兼容 Sass）
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
    // 允许 rpx 单位（小程序单位）
    'unit-no-unknown': [true, {
      ignoreUnits: ['rpx']
    }],
    // 允许未知的类型选择器（小程序组件）
    'selector-type-no-unknown': [true, {
      ignoreTypes: ['page', 'view', 'text', 'button', 'image', 'scroll-view', 'swiper']
    }]
  },
  ignoreFiles: [
    '**/*.js',
    '**/*.jsx',
    '**/*.ts',
    '**/*.tsx',
    '**/*.png',
    '**/*.jpg',
    '**/*.jpeg',
    '**/*.gif',
    '**/*.svg',
    '**/*.json',
    '.{temp,cache,git}/**/*',
    'node_modules/**/*',
    'dist/**/*'
  ]
}