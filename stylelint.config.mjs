// Stylelint for the site's CSS: global tokens + CSS Modules, plain CSS only.
/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard'],
  // design/ holds the prototype's style.css: a reference, kept as approved.
  ignoreFiles: ['design/**', '.next/**', 'node_modules/**', 'coverage/**'],
  rules: {
    // CSS Modules: :global(...) opts a selector out of local scoping, composes reuses a class.
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
    'property-no-unknown': [true, { ignoreProperties: ['composes'] }],
  },
}

export default config
