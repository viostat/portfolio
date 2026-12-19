// A quiet, ink-on-paper syntax theme that matches the site palette.
export const notebookTheme = {
  name: 'notebook',
  type: 'light',
  colors: {
    'editor.background': '#F3F0EB',
    'editor.foreground': '#302E2B',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment', 'string.quoted.docstring'], settings: { foreground: '#7A736B', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.logical'], settings: { foreground: '#8A5243' } },
    { scope: ['string', 'string.quoted', 'string.template'], settings: { foreground: '#4C6451' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#4A5F73' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#302E2B', fontStyle: '' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#4A5F73' } },
    { scope: ['variable', 'variable.parameter', 'meta.definition.variable'], settings: { foreground: '#302E2B' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#57524C' } },
    { scope: ['meta.preprocessor', 'keyword.control.directive', 'entity.name.function.preprocessor'], settings: { foreground: '#8A5243' } },
  ],
};
