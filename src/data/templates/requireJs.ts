import { factTemplate, multiTemplate, scenarioVars } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['requirejs', 'javascript', 'amd'];

/**
 * Domain: JavaScript with RequireJS.
 * Covers requirejs-config.js (map/paths/shim/deps), data-mage-init,
 * x-magento-init, AMD modules, and JS mixins.
 */
export const requireJsTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'requirejs-config-location',
    domain: 'requirejs',
    difficulty: 'easy',
    tags: TAGS,
    facts: [
      {
        prompt:
          'Where do you place a RequireJS configuration file so it is merged into the storefront RequireJS config for a theme "{{Vendor}}/{{theme}}"?',
        correct: 'app/design/frontend/{{Vendor}}/{{theme}}/requirejs-config.js',
        distractors: [
          'app/design/frontend/{{Vendor}}/{{theme}}/web/requirejs-config.js',
          'app/design/frontend/{{Vendor}}/{{theme}}/etc/requirejs-config.js',
          'app/design/frontend/{{Vendor}}/{{theme}}/view/requirejs-config.js',
          'pub/static/frontend/{{Vendor}}/{{theme}}/requirejs-config.js',
        ],
        explanation:
          'requirejs-config.js is placed at the theme root (or a module\u2019s view/<area>/ directory). Magento merges all such files into a single requirejs-config.js during deployment.',
        reference: 'Frontend Developer Guide: Configure RequireJS',
      },
    ],
    vars: scenarioVars,
  }),

  factTemplate({
    id: 'requirejs-config-keys',
    domain: 'requirejs',
    difficulty: 'medium',
    tags: [...TAGS, 'config'],
    facts: [
      {
        prompt:
          'In requirejs-config.js, which configuration key creates an alias so that requiring one module name resolves to a different module?',
        code: "var config = {\n    map: {\n        '*': {\n            customSlider: '{{Vendor}}_Module/js/slider'\n        }\n    }\n};",
        codeLanguage: 'js',
        correct: 'map',
        distractors: ['paths', 'shim', 'deps', 'config', 'bundles'],
        explanation:
          'map remaps a dependency id to another module (optionally scoped to a specific requester or "*" for all). paths set base URLs/locations, while shim configures non-AMD scripts.',
        reference: 'Frontend Developer Guide: RequireJS map',
      },
      {
        prompt:
          'Which requirejs-config.js key would you use to declare dependencies and an exported global for a legacy, non-AMD JavaScript library?',
        correct: 'shim',
        distractors: ['map', 'paths', 'deps', 'config', 'waitSeconds'],
        explanation:
          'shim configures non-AMD scripts: it lists their dependencies and the global variable they export so RequireJS can manage load order, e.g. shim: { legacy: { deps: ["jquery"], exports: "Legacy" } }.',
        reference: 'Frontend Developer Guide: RequireJS shim',
      },
      {
        prompt:
          'What is the purpose of the "deps" array at the top level of requirejs-config.js?',
        correct: 'It lists modules that should be loaded on every page as soon as RequireJS initializes.',
        distractors: [
          'It maps module aliases to real paths.',
          'It defines the export global for non-AMD scripts.',
          'It registers KnockoutJS bindings.',
          'It declares the list of LESS files to compile.',
        ],
        explanation:
          'Top-level deps tells RequireJS to load the listed modules automatically on page load (e.g. mage/bootstrap), without an explicit require call.',
        reference: 'Frontend Developer Guide: RequireJS deps',
      },
    ],
  }),

  factTemplate({
    id: 'requirejs-mage-init',
    domain: 'requirejs',
    difficulty: 'medium',
    tags: [...TAGS, 'init'],
    facts: [
      {
        prompt:
          'You need to attach a JS widget to a specific DOM element declaratively in a template. Which attribute initializes the component on that element?',
        code: '<div data-mage-init=\'{"{{Vendor}}_Module/js/widget": {"option": true}}\'></div>',
        codeLanguage: 'js',
        correct: 'data-mage-init',
        distractors: ['data-bind', 'data-role', 'x-magento-init', 'data-component', 'data-require'],
        explanation:
          'data-mage-init binds a JS component to the element it is declared on. The JSON keys are component paths and the values are the options passed to the component for that node.',
        reference: 'Frontend Developer Guide: Initialize JS components',
      },
      {
        prompt:
          'Which initialization approach lets you target an element with a CSS selector (or "*") from a separate <script type="text/x-magento-init"> block?',
        code: '<script type="text/x-magento-init">\n{\n    "*": { "{{Vendor}}_Module/js/component": {} }\n}\n</script>',
        codeLanguage: 'js',
        correct: 'x-magento-init',
        distractors: ['data-mage-init', 'data-bind', 'require-init', 'mage-bootstrap', 'knockout-init'],
        explanation:
          'text/x-magento-init initializes components without coupling the JSON to a single element\u2019s data attribute. The outer keys are selectors ("*" = the document/no element) mapping to component:options pairs.',
        reference: 'Frontend Developer Guide: x-magento-init',
      },
    ],
    vars: scenarioVars,
  }),

  factTemplate({
    id: 'requirejs-mixins',
    domain: 'requirejs',
    difficulty: 'hard',
    tags: [...TAGS, 'mixins'],
    facts: [
      {
        prompt:
          'You must extend the behavior of an existing JS component (e.g. Magento_Checkout/js/view/payment) without overriding the whole file. What is the recommended mechanism?',
        correct:
          'Declare a mixin in requirejs-config.js under config.mixins, pointing the target module at your extension module that wraps its methods.',
        distractors: [
          'Override the file by placing a copy at the same path in your theme.',
          'Use a di.xml plugin on the JavaScript class.',
          'Add a map entry pointing the target to your file.',
          'Edit the vendor file directly in the module.',
        ],
        explanation:
          'JS mixins are declared via config: { mixins: { "Original/module": { "Your_Module/js/mixin": true } } }. The mixin returns a function that receives and wraps the original component, similar to a plugin around interceptors.',
        reference: 'Frontend Developer Guide: Extend a JS component with a mixin',
      },
      {
        prompt:
          'Which AMD definition correctly declares a module that depends on jQuery and the Magento "mage/url" module?',
        code: "define([\n    'jquery',\n    'mage/url'\n], function ($, urlBuilder) {\n    'use strict';\n    return function (config) { /* ... */ };\n});",
        codeLanguage: 'js',
        correct:
          'The dependency array order matches the callback parameter order: $ = jquery, urlBuilder = mage/url.',
        distractors: [
          'The callback parameters are matched to dependencies by name, not order.',
          'define must list dependencies as a comma-separated string, not an array.',
          'mage/url cannot be a dependency of a custom AMD module.',
          'jQuery must be required with require(), never define().',
        ],
        explanation:
          'In AMD, define(deps, factory) maps the dependency array positionally to the factory function\u2019s parameters. So the first parameter is jquery and the second is mage/url.',
        reference: 'Frontend Developer Guide: AMD modules',
      },
    ],
  }),

  multiTemplate({
    id: 'requirejs-multi-truths',
    domain: 'requirejs',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about RequireJS in Adobe Commerce are correct?',
        corrects: [
          'map remaps a module id to a different module implementation.',
          'shim configures dependencies and exports for non-AMD scripts.',
          'data-mage-init initializes a component on the element that declares it.',
          'JS mixins are declared under config.mixins in requirejs-config.js.',
          'Top-level deps loads listed modules on every page automatically.',
        ],
        distractors: [
          'paths is used to declare KnockoutJS bindings.',
          'x-magento-init must always target a single element by id.',
          'The only way to change a component is to copy and override its file.',
          'requirejs-config.js must be placed in the theme\u2019s web/ directory.',
        ],
        explanation:
          'map aliases modules, shim handles non-AMD scripts, data-mage-init binds to its host element, mixins extend components non-destructively, and deps auto-loads modules per page.',
        reference: 'Frontend Developer Guide: RequireJS',
      },
    ],
  }),

  factTemplate({
    id: 'requirejs-jquery-widget',
    domain: 'requirejs',
    difficulty: 'hard',
    tags: [...TAGS, 'widget'],
    facts: [
      {
        prompt:
          'Magento provides a jQuery UI widget factory wrapper. Which module do you depend on to define a custom jQuery widget?',
        code: "define(['jquery', 'jquery-ui-modules/widget'], function ($) {\n    $.widget('vendor.myWidget', { /* ... */ });\n    return $.vendor.myWidget;\n});",
        codeLanguage: 'js',
        correct: "'jquery-ui-modules/widget' (the jQuery UI widget factory)",
        distractors: [
          "'jquery/widget-factory'",
          "'mage/widget'",
          "'knockout' \u2014 widgets are Knockout components",
          "'Magento_Ui/js/lib/widget'",
        ],
        explanation:
          'Custom jQuery widgets use the jQuery UI widget factory, available via jquery-ui-modules/widget. You then call $.widget(\'namespace.name\', {...}) to register the widget.',
        reference: 'Frontend Developer Guide: jQuery widgets',
      },
      {
        prompt:
          'When initializing a jQuery widget via data-mage-init, how does Magento know which widget to invoke?',
        code: '<div data-mage-init=\'{"accordion": {"active": 0}}\'></div>',
        codeLanguage: 'js',
        correct:
          'The JSON key (e.g. "accordion") is a RequireJS module alias that returns/registers the widget, which is then applied to the element.',
        distractors: [
          'The key must be the full CSS selector of the element.',
          'The key is the PHP block class name.',
          'Magento guesses the widget from the element\u2019s tag name.',
          'The key must always be "widget" with the name in the value.',
        ],
        explanation:
          'In data-mage-init the JSON keys are component/widget identifiers resolved through RequireJS (including mapped aliases like "accordion"). The matching component is initialized on the host element with the provided options.',
        reference: 'Frontend Developer Guide: Initialize JS components',
      },
    ],
  }),

  factTemplate({
    id: 'requirejs-paths-config',
    domain: 'requirejs',
    difficulty: 'medium',
    tags: [...TAGS, 'config'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'Which requirejs-config.js key assigns a short alias to a third-party library located at a specific path (without a module-relative id)?',
        code: "var config = {\n    paths: {\n        slick: '{{Vendor}}_Module/js/lib/slick.min'\n    }\n};",
        codeLanguage: 'js',
        correct: 'paths',
        distractors: ['map', 'shim', 'deps', 'config', 'packages'],
        explanation:
          'paths maps a module id to an actual file location/baseUrl-relative path (extension omitted). map is for aliasing one module id to another; shim is for non-AMD scripts.',
        reference: 'Frontend Developer Guide: RequireJS paths',
      },
      {
        prompt:
          'In requirejs-config.js, what does a "config" key (e.g. config: { mixins: {...} }) at the top level configure?',
        correct: 'Per-module configuration values (including the mixins map) passed to modules via module.config().',
        distractors: [
          'The list of files to bundle for production.',
          'The LESS variables for the theme.',
          'The baseUrl for all module resolution.',
          'The set of layout handles to load.',
        ],
        explanation:
          'The top-level config object holds per-module configuration. Notably, config.mixins declares JS mixins, and modules can read their own config via module.config().',
        reference: 'Frontend Developer Guide: RequireJS module config',
      },
    ],
  }),

  factTemplate({
    id: 'requirejs-mixin-shape',
    domain: 'requirejs',
    difficulty: 'hard',
    tags: [...TAGS, 'mixins'],
    facts: [
      {
        prompt:
          'What must a JS mixin module RETURN to correctly extend a target component?',
        code: "define([], function () {\n    'use strict';\n    return function (target) {\n        return target.extend({\n            initialize: function () {\n                this._super();\n                // extra behavior\n                return this;\n            }\n        });\n    };\n});",
        codeLanguage: 'js',
        correct: 'A function that receives the original component and returns the extended/wrapped version.',
        distractors: [
          'An object literal that is merged onto the target automatically.',
          'A plain string naming the method to override.',
          'A jQuery widget definition.',
          'Nothing \u2014 mixins only register side effects on load.',
        ],
        explanation:
          'A mixin exports a function taking the target component and returning the modified component (commonly via target.extend({...}) and this._super()). RequireJS applies it because of the config.mixins declaration.',
        reference: 'Frontend Developer Guide: JS mixins',
      },
      {
        prompt:
          'Inside a UI component/uiClass method overridden by a mixin, how do you call the original (parent) implementation?',
        correct: 'this._super()',
        distractors: ['this.parent()', 'this.callParent()', 'this.__proto__.method()', 'super.method()'],
        explanation:
          'Magento\u2019s uiClass (based on the "class" library) provides this._super() to invoke the overridden parent method from within an extended method.',
        reference: 'Frontend Developer Guide: uiClass and _super',
      },
    ],
  }),
];
