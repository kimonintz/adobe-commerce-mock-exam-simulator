import { factTemplate, multiTemplate, scenarioVars } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['themes', 'theme-inheritance', 'app-design'];

/**
 * Domain: Themes & Theme Inheritance.
 * Covers theme.xml, registration.php, the app/design structure, fallback,
 * overrides, parent inheritance, and Composer distribution.
 */
export const themeTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'themes-registration',
    domain: 'themes',
    difficulty: 'easy',
    tags: TAGS,
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'A developer creates a new frontend theme for vendor "{{Vendor}}". Where must the theme directory be located, and which two files are required to register it?',
        correct:
          'app/design/frontend/{{Vendor}}/{{theme}}/ containing theme.xml and registration.php',
        distractors: [
          'app/code/{{Vendor}}/{{theme}}/ containing theme.xml and module.xml',
          'app/design/adminhtml/{{Vendor}}/{{theme}}/ containing theme.xml and composer.json',
          'pub/static/frontend/{{Vendor}}/{{theme}}/ containing view.xml and registration.php',
          'app/design/frontend/{{Vendor}}/{{theme}}/ containing only composer.json',
          'vendor/{{Vendor}}/{{theme}}/ containing theme.xml and di.xml',
        ],
        explanation:
          'A frontend theme lives under app/design/frontend/<Vendor>/<theme>. theme.xml declares the theme title and parent, while registration.php registers it with the component registrar (ComponentRegistrar::THEME).',
        reference: 'Frontend Developer Guide: Create a theme',
      },
      {
        prompt:
          'Which registration call correctly registers a frontend theme named "{{Vendor}}/{{theme}}" in registration.php?',
        code: "ComponentRegistrar::register(\n    ComponentRegistrar::THEME,\n    'frontend/{{Vendor}}/{{theme}}',\n    __DIR__\n);",
        codeLanguage: 'php',
        correct: 'It is correct — themes register with ComponentRegistrar::THEME and the area-prefixed path "frontend/{{Vendor}}/{{theme}}".',
        distractors: [
          'It is wrong — themes must use ComponentRegistrar::MODULE.',
          'It is wrong — the path must omit the "frontend/" area prefix.',
          'It is wrong — the path must be "{{Vendor}}_{{theme}}" using an underscore.',
          'It is wrong — themes are registered in theme.xml, never in registration.php.',
        ],
        explanation:
          'Themes are registered with ComponentRegistrar::THEME and a path of the form "<area>/<Vendor>/<theme>". The third argument is the directory of the registration file.',
        reference: 'Frontend Developer Guide: registration.php',
      },
    ],
  }),

  factTemplate({
    id: 'themes-inheritance',
    domain: 'themes',
    difficulty: 'medium',
    tags: [...TAGS, 'fallback'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'In theme.xml, how does the "{{Vendor}}/{{theme}}" theme declare that it inherits from the Luma theme?',
        code: '<theme xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n       xsi:noNamespaceSchemaLocation="urn:magento:framework:Config/etc/theme.xsd">\n    <title>{{Theme}}</title>\n    <!-- inheritance declared here -->\n</theme>',
        codeLanguage: 'xml',
        correct: '<parent>Magento/luma</parent>',
        distractors: [
          '<inherit>Magento/luma</inherit>',
          '<extends>Magento/luma</extends>',
          '<parent>Magento_Luma</parent>',
          '<theme parent="Magento/luma"/>',
          '<fallback>Magento/luma</fallback>',
        ],
        explanation:
          'Theme inheritance is declared with the <parent> node in theme.xml using the "Vendor/theme" notation, e.g. <parent>Magento/luma</parent>. The child then overrides only the files it needs.',
        reference: 'Frontend Developer Guide: Theme inheritance',
      },
      {
        prompt:
          'A child theme inherits from Magento/blank but does not provide a particular template. According to the static file fallback, where does Adobe Commerce look next?',
        correct:
          'It walks up the inheritance chain to the parent theme, and finally to the module\u2019s view files.',
        distractors: [
          'It returns a 404 because every template must be defined in the active theme.',
          'It looks only in pub/static and never in the parent theme.',
          'It searches sibling themes alphabetically until a match is found.',
          'It falls back to the adminhtml area templates.',
        ],
        explanation:
          'The fallback mechanism resolves missing files by ascending the theme inheritance chain (child \u2192 parent \u2192 grandparent) and finally falling back to the module\u2019s own view/frontend files.',
        reference: 'Frontend Developer Guide: Theme inheritance and fallback',
      },
    ],
  }),

  factTemplate({
    id: 'themes-override-location',
    domain: 'themes',
    difficulty: 'medium',
    tags: [...TAGS, 'overrides'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'To override the PHTML template Magento/Catalog\u2019s product list (Magento_Catalog::product/list.phtml) inside the "{{Vendor}}/{{theme}}" theme, where do you place the file?',
        correct:
          'app/design/frontend/{{Vendor}}/{{theme}}/Magento_Catalog/templates/product/list.phtml',
        distractors: [
          'app/design/frontend/{{Vendor}}/{{theme}}/templates/Magento_Catalog/product/list.phtml',
          'app/design/frontend/{{Vendor}}/{{theme}}/Magento/Catalog/view/templates/product/list.phtml',
          'app/code/Magento/Catalog/view/frontend/templates/product/list.phtml',
          'app/design/frontend/{{Vendor}}/{{theme}}/web/templates/product/list.phtml',
        ],
        explanation:
          'Theme template overrides live under <theme>/<Vendor_Module>/templates/. The module is expressed as Magento_Catalog (vendor underscore module), and the path after templates/ mirrors the module\u2019s view/frontend/templates path.',
        reference: 'Frontend Developer Guide: Override templates',
      },
      {
        prompt:
          'Where does a theme override a static view asset such as a module image Magento_Catalog::images/logo.svg?',
        correct:
          'app/design/frontend/{{Vendor}}/{{theme}}/Magento_Catalog/web/images/logo.svg',
        distractors: [
          'app/design/frontend/{{Vendor}}/{{theme}}/web/Magento_Catalog/images/logo.svg',
          'pub/static/frontend/{{Vendor}}/{{theme}}/Magento_Catalog/images/logo.svg',
          'app/design/frontend/{{Vendor}}/{{theme}}/Magento_Catalog/images/logo.svg',
          'app/code/Magento/Catalog/view/frontend/web/images/logo.svg',
        ],
        explanation:
          'Module-scoped static assets are overridden under <theme>/<Vendor_Module>/web/. The pub/static path is generated output of static content deployment, not a source override location.',
        reference: 'Frontend Developer Guide: Override static assets',
      },
    ],
  }),

  factTemplate({
    id: 'themes-structure',
    domain: 'themes',
    difficulty: 'easy',
    tags: [...TAGS, 'structure'],
    facts: [
      {
        prompt:
          'Inside a theme, which directory holds source files (LESS, JS, images, fonts) that are processed during static content deployment?',
        correct: 'web/',
        distractors: ['view/', 'pub/', 'media/', 'assets/', 'static/'],
        explanation:
          'The web/ directory contains the theme\u2019s source static assets (web/css/source, web/js, web/images, web/fonts). These are compiled/copied into pub/static during deployment.',
        reference: 'Frontend Developer Guide: Theme structure',
      },
      {
        prompt:
          'What is the purpose of the etc/view.xml file in a theme?',
        correct:
          'It configures product image sizes, gallery settings, and other view-level design properties for the theme.',
        distractors: [
          'It registers the theme with the component registrar.',
          'It declares RequireJS module paths and shims.',
          'It defines layout handles and block structure.',
          'It lists the LESS files to compile.',
        ],
        explanation:
          'etc/view.xml holds design configuration such as image dimensions (e.g. product thumbnails, swatches) and gallery/zoom options. It can override the parent theme\u2019s view.xml values.',
        reference: 'Frontend Developer Guide: Configure images / view.xml',
      },
      {
        prompt:
          'Which file inside a theme provides the storefront thumbnail shown in Admin \u2192 Content \u2192 Design \u2192 Themes?',
        correct: 'media/preview.jpg',
        distractors: ['web/preview.jpg', 'etc/preview.jpg', 'theme-preview.png in the theme root', 'pub/static/preview.jpg'],
        explanation:
          'A theme can ship a media/preview.jpg image that is displayed as the theme preview in the Admin theme grid.',
        reference: 'Frontend Developer Guide: Theme structure',
      },
    ],
  }),

  multiTemplate({
    id: 'themes-multi-truths',
    domain: 'themes',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about Adobe Commerce themes and inheritance are correct?',
        corrects: [
          'A theme declares its parent in theme.xml using the <parent> node.',
          'Themes can be distributed and installed as Composer packages.',
          'A child theme only needs to include the files it overrides; everything else falls back to the parent.',
          'registration.php registers the theme with ComponentRegistrar::THEME.',
          'Static source assets in a theme live under the web/ directory.',
        ],
        distractors: [
          'A theme must redeclare every template from its parent or the page will not render.',
          'Theme inheritance is configured in di.xml.',
          'A theme can only inherit from another theme in the same vendor namespace.',
          'Overrides for the Magento_Catalog module are placed in a Catalog/ folder without the vendor prefix.',
        ],
        explanation:
          'Inheritance is set in theme.xml via <parent>; themes ship as Composer packages; children override selectively and rely on fallback; registration uses ComponentRegistrar::THEME; source assets live under web/. Module overrides use the Vendor_Module folder name.',
        reference: 'Frontend Developer Guide: Themes',
      },
    ],
  }),

  factTemplate({
    id: 'themes-composer-distribution',
    domain: 'themes',
    difficulty: 'medium',
    tags: [...TAGS, 'composer'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'A theme is distributed as a Composer package. Which "type" must its composer.json declare so Magento installs it into the correct location?',
        correct: 'magento2-theme',
        distractors: ['magento2-module', 'magento2-component', 'magento2-language', 'magento2-library', 'metapackage'],
        explanation:
          'A theme package declares "type": "magento2-theme" in composer.json. The magento/composer-installer then places it under app/design/<area>/<Vendor>/<theme> based on that type.',
        reference: 'Frontend Developer Guide: Package a theme',
      },
      {
        prompt:
          'When a theme is installed via Composer, where do its files physically reside?',
        correct: 'vendor/<vendor>/<package> (and they are referenced from there, not copied into app/design)',
        distractors: [
          'app/design/frontend/<Vendor>/<theme> only',
          'pub/static/frontend/<Vendor>/<theme>',
          'generated/code/<Vendor>/<theme>',
          'lib/web/<Vendor>/<theme>',
        ],
        explanation:
          'Composer-installed themes live under vendor/. The component registrar registers their real path, and the fallback/deployment read them directly from vendor/ — they are not duplicated into app/design.',
        reference: 'Frontend Developer Guide: Composer themes',
      },
      {
        prompt:
          'Which file is REQUIRED in a Composer-distributed theme package but optional for a theme created directly under app/design?',
        correct: 'composer.json',
        distractors: ['theme.xml', 'registration.php', 'view.xml', 'web/css/source/_theme.less'],
        explanation:
          'theme.xml and registration.php are always required. composer.json is only required when the theme is distributed as a Composer package (to declare name, type, dependencies, and autoloading of registration.php).',
        reference: 'Frontend Developer Guide: Package a theme',
      },
    ],
  }),

  factTemplate({
    id: 'themes-fallback-details',
    domain: 'themes',
    difficulty: 'hard',
    tags: [...TAGS, 'fallback'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'A storefront uses theme "{{Vendor}}/{{theme}}" which inherits Magento/luma, which inherits Magento/blank. For a non-localized template, what is the correct fallback resolution order?',
        correct:
          '{{Vendor}}/{{theme}} \u2192 Magento/luma \u2192 Magento/blank \u2192 the module\u2019s view/frontend (then view/base) files',
        distractors: [
          'Magento/blank \u2192 Magento/luma \u2192 {{Vendor}}/{{theme}} \u2192 module files',
          '{{Vendor}}/{{theme}} \u2192 module files only (parents are skipped for templates)',
          'module files \u2192 {{Vendor}}/{{theme}} \u2192 Magento/luma \u2192 Magento/blank',
          '{{Vendor}}/{{theme}} \u2192 Magento/blank \u2192 Magento/luma \u2192 module files',
        ],
        explanation:
          'Template fallback ascends the inheritance chain starting from the active theme through each parent, and only then falls back to the module\u2019s view/frontend and finally view/base directories.',
        reference: 'Frontend Developer Guide: Static file fallback',
      },
      {
        prompt:
          'For LOCALIZED static files (e.g. a translated image), what extra level does the fallback add compared to non-localized files?',
        correct:
          'It first checks the locale-specific directory (e.g. web/i18n/<locale>) within each theme before the theme\u2019s default web files.',
        distractors: [
          'It checks the adminhtml area before the frontend area.',
          'It skips parent themes entirely for localized files.',
          'It looks only in pub/static and never in the theme source.',
          'There is no difference; localization does not affect fallback.',
        ],
        explanation:
          'Localized files add a locale dimension: the resolver checks the i18n/<locale> path in each theme of the chain before falling back to the theme\u2019s default (non-localized) assets.',
        reference: 'Frontend Developer Guide: Static file fallback for localized files',
      },
      {
        prompt:
          'Which Admin configuration determines which theme is the active theme for a store view?',
        correct: 'Content \u2192 Design \u2192 Configuration (Stores \u2192 Configuration \u2192 General \u2192 Design)',
        distractors: [
          'Stores \u2192 Configuration \u2192 Advanced \u2192 System',
          'Content \u2192 Elements \u2192 Blocks',
          'System \u2192 Tools \u2192 Cache Management',
          'Stores \u2192 Attributes \u2192 Product',
        ],
        explanation:
          'The active theme per store view is set in Admin under Content \u2192 Design \u2192 Configuration (backed by Stores \u2192 Configuration \u2192 Design). It can also be applied via the design/theme/theme_id config path.',
        reference: 'Frontend Developer Guide: Apply a theme',
      },
    ],
  }),
];
