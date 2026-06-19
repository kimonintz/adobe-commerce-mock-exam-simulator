import type { DomainId, ExamDomain } from '@/types';

/**
 * AD0-E726 — Adobe Commerce Front-End Developer exam blueprint.
 *
 * Weights below reflect the relative emphasis of each objective area on the
 * exam and on the Adobe Commerce Front-End Developer Guide. They are used by
 * the generation engine to proportionally sample questions so a generated
 * exam mirrors the real distribution. Weights sum to 100.
 */
export const EXAM_DOMAINS: ExamDomain[] = [
  {
    id: 'themes',
    name: 'Themes',
    blueprintTitle: 'Themes & Theme Inheritance',
    weight: 18,
    description:
      'Create and customize Adobe Commerce (Magento) frontend themes, register them, apply inheritance, override templates and static assets, and configure theme structure under app/design.',
    objectives: [
      'Declare a theme with theme.xml and registration.php',
      'Apply theme inheritance via the parent node',
      'Override base/blank templates, layout, and web assets',
      'Configure the theme fallback and override hierarchy',
      'Manage Composer-distributed themes and media/preview images',
    ],
  },
  {
    id: 'layout-xml',
    name: 'Layout XML',
    blueprintTitle: 'Layout, Blocks & Containers',
    weight: 20,
    description:
      'Use layout XML to compose pages with containers and blocks, reference and reorder elements, manage handles, and wire blocks to templates and view models.',
    objectives: [
      'Differentiate containers from blocks',
      'Use referenceBlock / referenceContainer to modify the page',
      'Work with layout handles and handle merging',
      'Move, remove, and reorder elements (before/after)',
      'Pass arguments and view models to blocks',
    ],
  },
  {
    id: 'requirejs',
    name: 'RequireJS',
    blueprintTitle: 'JavaScript with RequireJS',
    weight: 14,
    description:
      'Configure RequireJS, declare modules and dependencies, use requirejs-config.js for maps/paths/shim, and initialize JS components via data-mage-init and text!/x-magento-init.',
    objectives: [
      'Author requirejs-config.js with map, paths, shim, deps',
      'Initialize components with data-mage-init and x-magento-init',
      'Define AMD modules and manage dependencies',
      'Use mixins to extend existing JS components',
      'Understand the jQuery widget / UI component bootstrap',
    ],
  },
  {
    id: 'knockoutjs',
    name: 'KnockoutJS',
    blueprintTitle: 'KnockoutJS & Templating',
    weight: 12,
    description:
      'Build dynamic UI with Knockout bindings, observables, custom Magento KO bindings (scope, i18n, template), and HTML templates resolved through the text plugin.',
    objectives: [
      'Use core KO bindings (text, click, css, visible, foreach)',
      'Use Magento bindings: scope, i18n, template, render',
      'Work with observables and observableArrays',
      'Bind a KO template to a UI component view model',
      'Understand uiComponent / uiElement / uiCollection',
    ],
  },
  {
    id: 'less',
    name: 'LESS',
    blueprintTitle: 'LESS & Styling',
    weight: 12,
    description:
      'Style themes with LESS: the _module.less / _extend.less / _theme.less structure, the UI library mixins, variables, @magento_import, and CSS preprocessing pipeline.',
    objectives: [
      'Use _module.less, _extend.less, and _theme.less correctly',
      'Use @magento_import vs standard @import',
      'Override and extend the Magento UI library',
      'Configure variables and mixins (.lib-*)',
      'Understand server-side vs client-side LESS compilation',
    ],
  },
  {
    id: 'ui-components',
    name: 'UI Components',
    blueprintTitle: 'UI Components',
    weight: 14,
    description:
      'Configure declarative UI components via XML, understand component lifecycle, link JS constructors to definitions, and customize listing/form components and their data providers.',
    objectives: [
      'Read and modify UI component XML configuration',
      'Understand the component.js / definition.map structure',
      'Configure listing, form, and grid components',
      'Bind data providers and DataSource components',
      'Extend a UI component via the JS constructor and mixins',
    ],
  },
  {
    id: 'static-content',
    name: 'Static Content',
    blueprintTitle: 'Static Content Deployment',
    weight: 6,
    description:
      'Deploy and manage frontend static assets: setup:static-content:deploy strategies, deployed file structure under pub/static, view.xml, and cache/versioning behavior.',
    objectives: [
      'Run setup:static-content:deploy with the right flags',
      'Understand quick / standard / compact deploy strategies',
      'Manage pub/static structure and static content signing',
      'Configure images and view.xml',
      'Clear and version static assets across modes',
    ],
  },
  {
    id: 'dev-tools',
    name: 'Developer Tools',
    blueprintTitle: 'Developer Tools & Workflow',
    weight: 4,
    description:
      'Use CLI, deploy modes, and developer tooling: developer vs production mode, cache management, Grunt for LESS, and debugging frontend issues.',
    objectives: [
      'Switch and reason about deploy modes (default/developer/production)',
      'Use bin/magento cache:* commands effectively',
      'Configure and run Grunt for frontend development',
      'Enable template path hints and debugging aids',
      'Use the CLI for theme and static content workflows',
    ],
  },
];

/** Lookup map keyed by domain id. */
export const DOMAIN_BY_ID: Record<DomainId, ExamDomain> = EXAM_DOMAINS.reduce(
  (acc, d) => {
    acc[d.id] = d;
    return acc;
  },
  {} as Record<DomainId, ExamDomain>,
);

/** All domain ids in blueprint order. */
export const ALL_DOMAIN_IDS: DomainId[] = EXAM_DOMAINS.map((d) => d.id);

/** Official-style metadata for the real certification exam. */
export const EXAM_META = {
  code: 'AD0-E726',
  title: 'Adobe Commerce Front-End Developer Professional',
  defaultQuestionCount: 50,
  defaultTimeLimitMinutes: 100,
  /** Adobe publishes a 68% passing score for this exam. */
  defaultPassingScore: 68,
} as const;
