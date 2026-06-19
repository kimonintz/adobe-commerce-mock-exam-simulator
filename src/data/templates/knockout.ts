import { factTemplate, multiTemplate } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['knockoutjs', 'templating', 'ui'];

/**
 * Domain: KnockoutJS & Templating.
 * Covers core KO bindings, Magento-specific bindings (scope, i18n, template,
 * render), observables, and the uiComponent/uiElement model.
 */
export const knockoutTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'ko-core-bindings',
    domain: 'knockoutjs',
    difficulty: 'easy',
    tags: TAGS,
    facts: [
      {
        prompt: 'Which KnockoutJS binding renders a block of markup once for each item in an array?',
        correct: 'foreach',
        distractors: ['each', 'repeat', 'forEach', 'loop', 'collection'],
        explanation:
          'The foreach binding iterates over an observableArray (or array), rendering its child markup for each element and exposing $data, $index, and $parent in the binding context.',
        reference: 'KnockoutJS documentation: foreach binding',
      },
      {
        prompt: 'Which KnockoutJS binding shows or hides an element by toggling its CSS display based on a boolean?',
        correct: 'visible',
        distractors: ['if', 'css', 'hidden', 'display', 'toggle'],
        explanation:
          'visible toggles the element\u2019s display style. By contrast, the if binding adds/removes the element from the DOM entirely rather than just hiding it.',
        reference: 'KnockoutJS documentation: visible binding',
      },
      {
        prompt: 'What is the difference between the KO bindings "text" and "html"?',
        correct:
          'text sets the element\u2019s text content and HTML-encodes the value; html sets innerHTML and renders markup unescaped.',
        distractors: [
          'They are identical; html is just an alias of text.',
          'text renders markup; html escapes it.',
          'html only works inside a foreach; text works anywhere.',
          'text is observable-aware; html is not.',
        ],
        explanation:
          'The text binding safely escapes content (preventing XSS). The html binding injects raw markup and must only be used with trusted content.',
        reference: 'KnockoutJS documentation: text and html bindings',
      },
    ],
  }),

  factTemplate({
    id: 'ko-magento-bindings',
    domain: 'knockoutjs',
    difficulty: 'medium',
    tags: [...TAGS, 'magento-bindings'],
    facts: [
      {
        prompt:
          'Which Magento-specific Knockout binding links a section of HTML to a UI component view model identified by its name in the components tree?',
        correct: 'scope',
        distractors: ['component', 'template', 'render', 'uiComponent', 'bind'],
        explanation:
          'The scope binding (data-bind="scope: \'componentName\'") binds the enclosed markup to a registered UI component, making its observables available to the inner bindings via $data within that scope.',
        reference: 'Frontend Developer Guide: Knockout scope binding',
      },
      {
        prompt:
          'Which Knockout binding added by Magento renders a named HTML template and is commonly used together with the scope binding?',
        code: '<!-- ko template: getTemplate() --><!-- /ko -->',
        codeLanguage: 'js',
        correct: 'template',
        distractors: ['render', 'scope', 'view', 'partial', 'include'],
        explanation:
          'Magento extends the template binding so a UI component can render its configured template (often via getTemplate()). It resolves templates through the text! / RequireJS pipeline.',
        reference: 'Frontend Developer Guide: Knockout template binding',
      },
      {
        prompt: 'What does the Magento "i18n" Knockout binding do?',
        code: '<span data-bind="i18n: \'Add to Cart\'"></span>',
        codeLanguage: 'js',
        correct: 'It outputs a translated (localized) version of the provided string.',
        distractors: [
          'It formats a number according to the locale.',
          'It binds the element to an internationalized date picker.',
          'It loads a translation JSON file via AJAX.',
          'It sets the element\u2019s lang attribute.',
        ],
        explanation:
          'The i18n binding translates the given phrase using the storefront translation dictionaries, equivalent to the $t() / translate functionality in templates.',
        reference: 'Frontend Developer Guide: Knockout i18n binding',
      },
    ],
  }),

  factTemplate({
    id: 'ko-observables',
    domain: 'knockoutjs',
    difficulty: 'medium',
    tags: [...TAGS, 'observables'],
    facts: [
      {
        prompt:
          'You have an observable: this.count = ko.observable(0). How do you read its current value in JavaScript?',
        correct: 'Call it as a function: this.count()',
        distractors: [
          'Access it as a property: this.count',
          'Call this.count.get()',
          'Call this.count.value()',
          'Call ko.unwrap is required even outside bindings, this.count is invalid',
        ],
        explanation:
          'Observables are functions: call with no arguments to read (this.count()) and with an argument to write (this.count(5)). Inside bindings KO unwraps them automatically.',
        reference: 'KnockoutJS documentation: observables',
      },
      {
        prompt:
          'Which Knockout construct creates a value that is automatically recomputed when its dependent observables change?',
        correct: 'ko.computed (or ko.pureComputed)',
        distractors: ['ko.observableArray', 'ko.watch', 'ko.subscribe', 'ko.derived', 'ko.memo'],
        explanation:
          'A computed observable (ko.computed / ko.pureComputed) tracks the observables it reads and re-evaluates automatically when any of them change.',
        reference: 'KnockoutJS documentation: computed observables',
      },
    ],
  }),

  factTemplate({
    id: 'ko-ui-element',
    domain: 'knockoutjs',
    difficulty: 'hard',
    tags: [...TAGS, 'ui-element'],
    facts: [
      {
        prompt:
          'In the Magento UI component JS framework, which base object should a custom view model extend to participate in the components registry and KO bindings?',
        correct: 'Magento_Ui/js/lib/core/element/element (uiElement) or uiComponent',
        distractors: [
          'Backbone.Model',
          'jQuery.widget',
          'Magento_Ui/js/grid/listing only',
          'ko.viewModel',
        ],
        explanation:
          'UI component view models extend uiElement (or uiCollection / uiComponent) from Magento_Ui/js/lib/core/element. These integrate with the uiRegistry, links, and the scope binding.',
        reference: 'Frontend Developer Guide: UI component JavaScript',
      },
      {
        prompt:
          'What does the "links" (or imports/exports) configuration in a UI component view model accomplish?',
        correct:
          'It declaratively binds properties between components so changes propagate automatically via the uiRegistry.',
        distractors: [
          'It defines RequireJS shim dependencies.',
          'It maps LESS variables to CSS custom properties.',
          'It registers layout XML handles.',
          'It configures HTTP routes for AJAX calls.',
        ],
        explanation:
          'links/imports/exports set up two-way or one-way data linking between UI components using the registry path syntax, so values stay in sync without manual subscriptions.',
        reference: 'Frontend Developer Guide: UI component linking',
      },
    ],
  }),

  multiTemplate({
    id: 'ko-multi-truths',
    domain: 'knockoutjs',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about KnockoutJS usage in Adobe Commerce are correct?',
        corrects: [
          'The text binding HTML-encodes its output, while html renders raw markup.',
          'The scope binding ties markup to a registered UI component view model.',
          'Observables are read by calling them with no arguments.',
          'The i18n binding outputs a translated string.',
          'computed observables recompute when their dependencies change.',
        ],
        distractors: [
          'The visible binding removes the element from the DOM entirely.',
          'Observables are read by accessing them as plain properties.',
          'The foreach binding can only iterate plain arrays, never observableArrays.',
          'Magento removes Knockout entirely in favor of jQuery widgets.',
        ],
        explanation:
          'These statements reflect correct KO behavior in Magento: encoding via text, component binding via scope, function-call reads for observables, translation via i18n, and dependency tracking in computeds.',
        reference: 'Frontend Developer Guide: KnockoutJS',
      },
    ],
  }),

  factTemplate({
    id: 'ko-bindings-more',
    domain: 'knockoutjs',
    difficulty: 'medium',
    tags: [...TAGS, 'bindings'],
    facts: [
      {
        prompt:
          'Which Knockout binding adds or removes the element from the DOM entirely based on a condition (unlike visible, which only hides it)?',
        correct: 'if',
        distractors: ['visible', 'with', 'hidden', 'toggle', 'render'],
        explanation:
          'The if binding inserts/removes the markup from the DOM depending on the condition. visible keeps the element in the DOM and only toggles its CSS display.',
        reference: 'KnockoutJS documentation: if binding',
      },
      {
        prompt:
          'Which Knockout binding two-way binds a form input\u2019s value to an observable?',
        code: '<input type="text" data-bind="value: customerName"/>',
        codeLanguage: 'js',
        correct: 'value',
        distractors: ['text', 'input', 'model', 'bindValue', 'attr'],
        explanation:
          'The value binding two-way binds an input/select/textarea to an observable. textInput is similar but updates on every keystroke rather than on change/blur.',
        reference: 'KnockoutJS documentation: value binding',
      },
      {
        prompt:
          'Which Knockout binding updates an observable on every keystroke (immediate), commonly preferred over value for live search?',
        correct: 'textInput',
        distractors: ['value', 'keyup', 'liveValue', 'input', 'instant'],
        explanation:
          'textInput provides immediate two-way binding that reflects every change (typing, paste, autofill) in real time, whereas value typically updates on change/blur.',
        reference: 'KnockoutJS documentation: textInput binding',
      },
      {
        prompt:
          'Which Knockout binding sets one or more arbitrary HTML attributes from observable values?',
        code: '<a data-bind="attr: { href: url, title: caption }">link</a>',
        codeLanguage: 'js',
        correct: 'attr',
        distractors: ['css', 'style', 'html', 'prop', 'set'],
        explanation:
          'The attr binding sets HTML attributes (href, title, src, id, etc.) from an object of name\u2192value pairs. css toggles class names and style sets inline CSS.',
        reference: 'KnockoutJS documentation: attr binding',
      },
    ],
  }),

  factTemplate({
    id: 'ko-virtual-scope',
    domain: 'knockoutjs',
    difficulty: 'hard',
    tags: [...TAGS, 'magento-bindings'],
    facts: [
      {
        prompt:
          'Magento commonly applies the scope binding using a "virtual" (containerless) element. Which syntax is correct?',
        code: '<!-- ko scope: \'componentName\' -->\n    <!-- markup bound to the component -->\n<!-- /ko -->',
        codeLanguage: 'js',
        correct: 'Comment-based control-flow: <!-- ko scope: \'name\' --> ... <!-- /ko -->',
        distractors: [
          '<ko scope="name"></ko>',
          '<div ko-scope="name"></div>',
          '<!-- scope: name --> ... <!-- end -->',
          '<knockout scope="name"/>',
        ],
        explanation:
          'Knockout supports containerless (virtual) bindings using <!-- ko binding: value --> ... <!-- /ko --> comment pairs. Magento uses this with scope to bind a region to a UI component without an extra wrapper element.',
        reference: 'Frontend Developer Guide: Knockout virtual elements',
      },
      {
        prompt:
          'In a Magento UI component\u2019s view model, which property names the HTML template that the component renders?',
        correct: 'template (e.g. template: "Vendor_Module/component-template")',
        distractors: ['view', 'tpl', 'render', 'html', 'markup'],
        explanation:
          'The template property points to the .html knockout template (resolved via the text! plugin and fallback). It is rendered through the getTemplate()/template binding.',
        reference: 'Frontend Developer Guide: UI component templates',
      },
    ],
  }),

  factTemplate({
    id: 'ko-component-html-location',
    domain: 'knockoutjs',
    difficulty: 'medium',
    tags: [...TAGS, 'templates'],
    facts: [
      {
        prompt:
          'Where are Knockout (.html) templates for UI components stored within a module?',
        correct: 'view/frontend/web/template/',
        distractors: [
          'view/frontend/templates/',
          'view/frontend/ui_component/',
          'view/frontend/web/js/template/',
          'view/frontend/layout/',
        ],
        explanation:
          'Knockout HTML templates live under view/<area>/web/template/. (PHTML templates, by contrast, live in view/<area>/templates/.) They are loaded by the text! plugin at runtime.',
        reference: 'Frontend Developer Guide: Knockout template location',
      },
      {
        prompt:
          'Which RequireJS plugin loads a Knockout HTML template file as a string for rendering?',
        correct: 'text! (e.g. text!Vendor_Module/template/widget.html)',
        distractors: ['html!', 'tpl!', 'ko!', 'template!', 'raw!'],
        explanation:
          'The text! plugin fetches the raw HTML template content. Magento\u2019s template engine then renders it with Knockout bindings against the component view model.',
        reference: 'Frontend Developer Guide: text plugin',
      },
    ],
  }),
];
