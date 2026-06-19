import { factTemplate, multiTemplate, scenarioVars } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['less', 'styling', 'css'];

/**
 * Domain: LESS & Styling.
 * Covers _module.less / _extend.less / _theme.less, @magento_import, the UI
 * library mixins (.lib-*), variables, and compilation modes.
 */
export const lessTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'less-file-roles',
    domain: 'less',
    difficulty: 'medium',
    tags: TAGS,
    facts: [
      {
        prompt:
          'In a module\u2019s view/frontend/web/css/source folder, what is the role of _module.less?',
        correct: 'It contains the module\u2019s own styles and is collected via the @magento_import directive.',
        distractors: [
          'It overrides the theme\u2019s global variables only.',
          'It is the entry point compiled directly into styles-m.css with no collection step.',
          'It extends another theme\u2019s styles without affecting the current module.',
          'It defines RequireJS paths for the module\u2019s JS.',
        ],
        explanation:
          '_module.less holds a module\u2019s styles. The theme\u2019s root styles-m.less / styles-l.less use @magento_import to gather all modules\u2019 _module.less files automatically.',
        reference: 'Frontend Developer Guide: CSS preprocessing / LESS file structure',
      },
      {
        prompt:
          'When should you use _extend.less in a theme rather than overriding the parent file entirely?',
        correct:
          'When you only want to add to or tweak the parent\u2019s styles\u2014_extend.less is automatically collected in addition to the parent styles.',
        distractors: [
          'When you want to completely replace the parent\u2019s styles.',
          'When defining JavaScript mixins.',
          'When configuring image sizes in view.xml.',
          '_extend.less is only valid in modules, never in themes.',
        ],
        explanation:
          '_extend.less lets you append/adjust styles without copying the whole file; it is merged in alongside the inherited styles, keeping overrides minimal and upgrade-safe.',
        reference: 'Frontend Developer Guide: Extend styles with _extend.less',
      },
      {
        prompt: 'What is the conventional purpose of _theme.less in a theme\u2019s web/css/source directory?',
        correct: 'It overrides the UI library\u2019s default variables (e.g. colors, fonts) for the whole theme.',
        distractors: [
          'It lists the modules to compile.',
          'It contains compiled CSS output.',
          'It registers the theme with the component registrar.',
          'It defines layout handles.',
        ],
        explanation:
          '_theme.less is where a theme redefines UI library variables (such as @primary__color or @font-family__base) to globally restyle components built on the Magento UI library.',
        reference: 'Frontend Developer Guide: Theme variables',
      },
    ],
  }),

  factTemplate({
    id: 'less-magento-import',
    domain: 'less',
    difficulty: 'hard',
    tags: [...TAGS, 'import'],
    facts: [
      {
        prompt: 'What is the key difference between @magento_import and the standard LESS @import?',
        correct:
          '@magento_import collects matching files from all modules/themes across the fallback paths, while @import includes a single specific file.',
        distractors: [
          '@magento_import is the standard CSS import; @import is Magento-only.',
          'They are identical; @magento_import is just deprecated syntax.',
          '@magento_import only works for CSS files, @import only for LESS.',
          '@import collects from all modules; @magento_import includes one file.',
        ],
        explanation:
          'The Magento-specific @magento_import (a directive, often written in a comment-like form) emits one @import per matching file found across modules and the theme fallback, enabling automatic collection of e.g. every _module.less.',
        reference: 'Frontend Developer Guide: @magento_import',
      },
      {
        prompt:
          'Why must @magento_import be written with the surrounding "//@magento_import" comment style rather than a plain directive?',
        correct:
          'So the standard LESS preprocessor ignores it, leaving Magento\u2019s preprocessor to expand it into multiple @import statements.',
        distractors: [
          'Because comments compile faster than directives.',
          'Because LESS forbids custom at-rules entirely.',
          'It is optional styling with no functional effect.',
          'Because it must be stripped before deployment.',
        ],
        explanation:
          'The directive is written so the LESS compiler treats it as a comment; Magento\u2019s preprocessing step recognizes the magento_import marker and replaces it with concrete @import lines for each collected file.',
        reference: 'Frontend Developer Guide: @magento_import',
      },
    ],
  }),

  factTemplate({
    id: 'less-ui-library',
    domain: 'less',
    difficulty: 'medium',
    tags: [...TAGS, 'ui-library'],
    facts: [
      {
        prompt:
          'The Magento UI library exposes reusable LESS mixins. What naming prefix do these mixins use?',
        code: '.lib-css(@_property, @_value);\n.lib-button();',
        codeLanguage: 'less',
        correct: '.lib-',
        distractors: ['.mage-', '.ui-', '.m2-', '.mixin-', '.lib_'],
        explanation:
          'The Magento UI library mixins are prefixed with .lib- (e.g. .lib-css, .lib-button, .lib-vendor-prefix-display). They live under lib/web/css/source/lib.',
        reference: 'Frontend Developer Guide: Magento UI library',
      },
      {
        prompt:
          'What is the recommended way to apply a vendor-prefixed CSS property like display:flex consistently using the UI library?',
        correct: 'Use the dedicated UI library mixin (e.g. .lib-vendor-prefix-display(flex)).',
        distractors: [
          'Hardcode every vendor prefix manually in _module.less.',
          'Add the property in view.xml.',
          'Configure it in requirejs-config.js.',
          'Vendor prefixes are added automatically by RequireJS.',
        ],
        explanation:
          'The UI library ships mixins (such as .lib-vendor-prefix-display) that emit the correct vendor prefixes, keeping prefixing consistent and maintainable.',
        reference: 'Frontend Developer Guide: Magento UI library mixins',
      },
    ],
  }),

  factTemplate({
    id: 'less-compilation',
    domain: 'less',
    difficulty: 'hard',
    tags: [...TAGS, 'compilation'],
    facts: [
      {
        prompt:
          'Adobe Commerce supports two LESS compilation modes. Which statement correctly contrasts server-side and client-side compilation?',
        correct:
          'Server-side compilation pre-compiles LESS to CSS during deployment (PHP), while client-side compilation ships LESS to the browser and compiles it with less.js at runtime\u2014useful for development.',
        distractors: [
          'Server-side uses less.js in the browser; client-side uses PHP.',
          'Both compile in the browser; the only difference is caching.',
          'Client-side compilation is required in production mode.',
          'Server-side compilation is only available in the Admin area.',
        ],
        explanation:
          'Server-side (default, required for production) compiles LESS with the PHP Less library and caches the result. Client-side uses less.js in the browser, which speeds the edit/refresh loop during development.',
        reference: 'Frontend Developer Guide: CSS preprocessing modes',
      },
    ],
    vars: scenarioVars,
  }),

  multiTemplate({
    id: 'less-multi-truths',
    domain: 'less',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about LESS in Adobe Commerce are correct?',
        corrects: [
          '_extend.less appends to inherited styles without replacing the whole file.',
          '@magento_import collects matching files from across modules and the fallback.',
          'UI library mixins are prefixed with .lib-.',
          '_theme.less overrides UI library variables for the theme.',
          'Server-side compilation pre-compiles LESS to CSS during deployment.',
        ],
        distractors: [
          'Client-side compilation is mandatory in production mode.',
          '@magento_import includes exactly one file like standard @import.',
          'UI library mixins use the .ui- prefix.',
          '_module.less must be imported manually in each theme\u2019s styles file.',
        ],
        explanation:
          'These reflect correct LESS practices: _extend.less for additive overrides, @magento_import for collection, .lib- mixins, _theme.less for variables, and server-side compile for production.',
        reference: 'Frontend Developer Guide: LESS & styling',
      },
    ],
  }),

  factTemplate({
    id: 'less-entry-points',
    domain: 'less',
    difficulty: 'medium',
    tags: [...TAGS, 'entry-points'],
    facts: [
      {
        prompt:
          'Which two root LESS files are the standard storefront entry points compiled into the main stylesheets?',
        correct: 'styles-m.less (mobile-first/base) and styles-l.less (desktop)',
        distractors: [
          'styles.less and print.less',
          'theme.less and module.less',
          'main.less and responsive.less',
          'app.less and admin.less',
        ],
        explanation:
          'The Luma-based storefront compiles styles-m.less (mobile and shared base) and styles-l.less (large/desktop screens). They use @magento_import to collect module styles.',
        reference: 'Frontend Developer Guide: Root source files',
      },
      {
        prompt:
          'In which theme directory do the root source LESS files (styles-m.less, styles-l.less) and the css/source folder reside?',
        correct: 'web/css/ (root files) and web/css/source/ (sources)',
        distractors: [
          'etc/css/',
          'view/css/source/',
          'pub/static/css/',
          'css/source/ at the theme root (no web/)',
        ],
        explanation:
          'A theme keeps its root LESS files in web/css and partials/variables under web/css/source (with _theme.less, _extend.less, etc.).',
        reference: 'Frontend Developer Guide: Theme CSS structure',
      },
    ],
  }),

  factTemplate({
    id: 'less-mixins-usage',
    domain: 'less',
    difficulty: 'hard',
    tags: [...TAGS, 'ui-library'],
    facts: [
      {
        prompt:
          'Which UI library mixin is the general-purpose helper to output a CSS property only when its value is not false (avoiding empty declarations)?',
        code: '.lib-css(@_property, @_value, @_prefix: 0);',
        codeLanguage: 'less',
        correct: '.lib-css()',
        distractors: ['.lib-prop()', '.lib-style()', '.lib-rule()', '.lib-declare()'],
        explanation:
          '.lib-css(@property, @value) outputs the property/value pair and intelligently skips output when the value is false, which is heavily used throughout the UI library for optional, variable-driven styles.',
        reference: 'Frontend Developer Guide: .lib-css mixin',
      },
      {
        prompt:
          'To reuse the UI library, what must a theme\u2019s _theme.less typically do before redefining variables, or what does the library rely on for defaults?',
        correct:
          'It relies on the UI library\u2019s default variables (in lib/web/css/source/lib/variables); _theme.less overrides only the variables it needs to change.',
        distractors: [
          'It must copy the entire lib/web/css/source/lib folder into the theme.',
          'It must disable @magento_import to load the library.',
          'It must compile the library separately with Grunt only.',
          'It must redeclare every UI variable or compilation fails.',
        ],
        explanation:
          'The UI library ships sensible default variables; a theme only overrides the subset it wants (colors, fonts, spacing) in _theme.less, and the rest fall back to the library defaults.',
        reference: 'Frontend Developer Guide: UI library variables',
      },
    ],
  }),

  factTemplate({
    id: 'less-import-rules',
    domain: 'less',
    difficulty: 'medium',
    tags: [...TAGS, 'import'],
    facts: [
      {
        prompt:
          'A theme needs to add styles for a single specific file in another module. Which import directive is appropriate?',
        correct: 'Standard @import to include that one specific .less file',
        distractors: [
          '//@magento_import to collect every module file',
          '@css-import for single files',
          '@include for single files',
          'Both are wrong; you cannot import a single file',
        ],
        explanation:
          'Use the standard LESS @import to pull in one specific file. //@magento_import is reserved for collecting matching files (like _module.less) from across all modules and the fallback.',
        reference: 'Frontend Developer Guide: @import vs @magento_import',
      },
      {
        prompt:
          'During server-side compilation, which PHP-based library does Adobe Commerce use to compile LESS to CSS?',
        correct: 'oyejorge/less.php (the PHP port of LESS)',
        distractors: [
          'node-sass',
          'The Ruby Sass compiler',
          'PostCSS',
          'Dart Sass',
        ],
        explanation:
          'Server-side LESS compilation uses the less.php library (oyejorge/less.php), a PHP implementation of the LESS compiler, producing CSS during static content deployment.',
        reference: 'Frontend Developer Guide: CSS preprocessing',
      },
    ],
  }),
];
