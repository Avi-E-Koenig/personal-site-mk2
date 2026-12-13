// Stylelint for the app's CSS. Tailwind-aware without a plugin: allow Tailwind's
// at-rules and functions so `@tailwind`, `@apply`, `@layer` and `theme()` pass.
/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['design-research/**', '.next/**', 'node_modules/**', 'coverage/**'],
  rules: {
    'at-rule-no-unknown': [
      true,
      { ignoreAtRules: ['tailwind', 'apply', 'layer', 'config', 'screen', 'variants'] },
    ],
    // @apply takes Tailwind class names, not CSS, so stylelint can't validate its prelude
    'at-rule-prelude-no-invalid': null,
    'at-rule-no-deprecated': [true, { ignoreAtRules: ['apply'] }],
    'function-no-unknown': [true, { ignoreFunctions: ['theme', 'screen'] }],
    // Tailwind-style RGB triplet tokens (`--ink: 24 24 27`) are used as rgb(var(--ink) / <alpha>)
    'color-function-notation': null,
    'alpha-value-notation': null,
  },
}

export default config
