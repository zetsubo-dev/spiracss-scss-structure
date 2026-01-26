// SpiraCSS Configuration for SCSS Structure Example
export default {
  aliasRoots: {
    components: ['src/components'],
    styles: ['src/styles'],
    assets: ['src/assets']
  },
  stylelint: {
    base: {
      external: {
        prefixes: ['u-']
      }
    }
  }
}
