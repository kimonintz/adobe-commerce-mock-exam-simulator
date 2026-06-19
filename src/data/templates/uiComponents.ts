import { factTemplate, multiTemplate } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['ui-components', 'declarative-ui', 'xml'];

/**
 * Domain: UI Components.
 * Covers declarative XML configuration, the listing/form/grid components,
 * data providers/DataSource, the definition.map / component.js structure,
 * and extending components.
 */
export const uiComponentTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'uic-config-location',
    domain: 'ui-components',
    difficulty: 'medium',
    tags: TAGS,
    facts: [
      {
        prompt:
          'Where is a UI component\u2019s top-level XML configuration (e.g. customer_listing.xml) placed within a module?',
        correct: 'view/<area>/ui_component/<component_name>.xml',
        distractors: [
          'view/<area>/layout/<component_name>.xml',
          'etc/ui_component/<component_name>.xml',
          'view/<area>/templates/<component_name>.xml',
          'ui_component/<area>/<component_name>.xml',
        ],
        explanation:
          'UI component XML definitions live under a module\u2019s view/<area>/ui_component/ directory. They are rendered into a page via a layout instruction such as <uiComponent name="customer_listing"/>.',
        reference: 'Frontend Developer Guide: UI components configuration',
      },
      {
        prompt: 'How is a UI component inserted into a page through layout XML?',
        correct: '<uiComponent name="customer_listing"/>',
        distractors: [
          '<block class="Magento\\Ui\\Component" name="customer_listing"/>',
          '<referenceComponent name="customer_listing"/>',
          '<component name="customer_listing"/>',
          '<uiElement name="customer_listing"/>',
        ],
        explanation:
          'The <uiComponent name="..."/> layout directive references a UI component XML definition by its file name and renders it on the page.',
        reference: 'Frontend Developer Guide: Render a UI component',
      },
    ],
  }),

  factTemplate({
    id: 'uic-data-source',
    domain: 'ui-components',
    difficulty: 'hard',
    tags: [...TAGS, 'data-provider'],
    facts: [
      {
        prompt:
          'In a listing UI component, which element supplies the data and is backed by a data provider class?',
        correct: '<dataSource> referencing a DataProvider via its argument configuration',
        distractors: [
          '<dataGrid> referencing a Block class',
          '<collection> referencing a ResourceModel',
          '<provider> referencing a layout handle',
          '<datasource> is auto-generated and cannot be configured',
        ],
        explanation:
          'A listing\u2019s <dataSource> wires a DataProvider (e.g. Magento\\Ui\\DataProvider or a custom one) that returns the data array. It is linked to the component via its name and the data provider configuration.',
        reference: 'Frontend Developer Guide: UI component data source',
      },
      {
        prompt:
          'What is the role of the "provider" property configured on most UI component nodes?',
        correct:
          'It declares the registry path of the data source the component imports its data and parameters from.',
        distractors: [
          'It specifies the RequireJS module that defines the component.',
          'It sets the LESS file used to style the component.',
          'It names the layout handle that renders the component.',
          'It defines the controller action that saves the form.',
        ],
        explanation:
          'The provider points a child component at the registry name of its data source/parent so it can read data, params, and update on changes through the component links.',
        reference: 'Frontend Developer Guide: UI component provider',
      },
    ],
  }),

  factTemplate({
    id: 'uic-js-constructor',
    domain: 'ui-components',
    difficulty: 'hard',
    tags: [...TAGS, 'javascript'],
    facts: [
      {
        prompt:
          'In a UI component\u2019s XML, which setting links the configuration node to the JavaScript constructor (the AMD module) that implements it?',
        correct: 'The "component" property in the node\u2019s <settings>, e.g. <item name="component" xsi:type="string">Magento_Ui/js/form/form</item>',
        distractors: [
          'The "class" attribute on the node\u2019s root element',
          'The "template" property in <settings>',
          'The "provider" property in <settings>',
          'The registration.php file of the module',
        ],
        explanation:
          'The component property names the RequireJS/AMD JS constructor that implements the node (e.g. Magento_Ui/js/form/form). It is how XML configuration maps to runtime JS behavior.',
        reference: 'Frontend Developer Guide: UI component JS constructor',
      },
      {
        prompt:
          'What is the recommended approach to change the behavior of a stock UI component\u2019s JS constructor?',
        correct: 'Add a JS mixin (via config.mixins in requirejs-config.js) that wraps the component\u2019s methods.',
        distractors: [
          'Edit the vendor JS file directly.',
          'Replace the component property with an unrelated module.',
          'Use a di.xml plugin on the PHP component class only.',
          'Override the entire UI component XML in the theme.',
        ],
        explanation:
          'JS mixins extend a component\u2019s constructor without copying it, the same mechanism used for any RequireJS module. XML edits change configuration, but behavior changes belong in a mixin.',
        reference: 'Frontend Developer Guide: Extend a UI component',
      },
    ],
  }),

  factTemplate({
    id: 'uic-form-fields',
    domain: 'ui-components',
    difficulty: 'medium',
    tags: [...TAGS, 'form'],
    facts: [
      {
        prompt:
          'In a form UI component, which structural elements group and define the editable inputs?',
        correct: '<fieldset> containing <field> elements',
        distractors: [
          '<group> containing <input> elements',
          '<columns> containing <column> elements',
          '<container> containing <block> elements',
          '<section> containing <control> elements',
        ],
        explanation:
          'Form components organize inputs in <fieldset> groups, each holding <field> nodes whose formElement (input, select, checkbox, etc.) and dataType configure the control.',
        reference: 'Frontend Developer Guide: Form component',
      },
      {
        prompt:
          'In a listing UI component, which element defines the displayed columns of the grid?',
        correct: '<columns> containing <column> elements',
        distractors: [
          '<fieldset> containing <field> elements',
          '<grid> containing <cell> elements',
          '<table> containing <td> elements',
          '<rows> containing <row> elements',
        ],
        explanation:
          'A listing\u2019s <columns> node holds <column> definitions (plus selectionsColumn/actionsColumn) that control which fields render and how (component, sorting, filters).',
        reference: 'Frontend Developer Guide: Listing component',
      },
    ],
  }),

  multiTemplate({
    id: 'uic-multi-truths',
    domain: 'ui-components',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about Adobe Commerce UI components are correct?',
        corrects: [
          'UI component XML lives under view/<area>/ui_component/.',
          'A component is rendered into a page with <uiComponent name="..."/> in layout XML.',
          'The "component" setting maps a node to its JavaScript (AMD) constructor.',
          'A listing\u2019s data comes from a configured dataSource/DataProvider.',
          'Behavioral changes to a component\u2019s JS are best done with a mixin.',
        ],
        distractors: [
          'UI component XML lives under etc/ui_component/.',
          'Form inputs are defined inside <columns>/<column> nodes.',
          'The only way to change a component is to copy its JS file.',
          'UI components cannot use data providers; they read directly from layout XML.',
        ],
        explanation:
          'UI components are declared in view/<area>/ui_component, rendered via <uiComponent>, mapped to JS via the component property, fed by a DataProvider, and extended with mixins.',
        reference: 'Frontend Developer Guide: UI components',
      },
    ],
  }),

  factTemplate({
    id: 'uic-knockout-relation',
    domain: 'ui-components',
    difficulty: 'hard',
    tags: [...TAGS, 'lifecycle'],
    facts: [
      {
        prompt:
          'Which base XML elements wrap a UI component definition and supply shared configuration to all of its children?',
        correct: 'The root component element with a <settings> node (and <argument name="data"> for the provider/config)',
        distractors: [
          'A <block> element with <arguments>',
          'A <container> with <referenceBlock>',
          'A <head> element with <css>',
          'A <module> element with <sequence>',
        ],
        explanation:
          'A UI component XML uses a root element (e.g. <listing>, <form>) containing <settings> and a data <argument> that feed shared config (deps, provider, namespace) down to child components.',
        reference: 'Frontend Developer Guide: UI component structure',
      },
      {
        prompt:
          'How are UI components rendered on the client \u2014 what underlying JS framework do they use for templating and reactivity?',
        correct: 'KnockoutJS (components extend uiElement/uiComponent and render Knockout HTML templates)',
        distractors: [
          'React',
          'Angular',
          'Vue',
          'Plain jQuery widgets only',
        ],
        explanation:
          'UI components are built on the Magento_Ui JS framework which uses KnockoutJS for data binding and rendering, with view models extending uiElement/uiCollection.',
        reference: 'Frontend Developer Guide: UI component JavaScript',
      },
    ],
  }),

  factTemplate({
    id: 'uic-definitions',
    domain: 'ui-components',
    difficulty: 'hard',
    tags: [...TAGS, 'definitions'],
    facts: [
      {
        prompt:
          'Where is the global mapping of UI component names to their default JS configuration (definition.map.xml / definition.xml) defined?',
        correct: 'In Magento_Ui module: view/base/ui_component/etc/ (definition.xml and definition.map.xml)',
        distractors: [
          'In each theme\u2019s web/js folder',
          'In app/etc/config.php',
          'In the di.xml of every module',
          'In pub/static/_requirejs',
        ],
        explanation:
          'Magento_Ui provides etc/definition.xml (and the map) under view/base/ui_component/etc, defining the default component\u2192JS-constructor and template mappings used across all UI components.',
        reference: 'Frontend Developer Guide: UI component definitions',
      },
      {
        prompt:
          'A listing UI component needs a top toolbar with filters, pagination, and a column controls dropdown. Which element groups these controls?',
        correct: '<listingToolbar> (containing filters, paging, columnsControls, etc.)',
        distractors: [
          '<toolbar> inside <columns>',
          '<header> inside <settings>',
          '<grid> with a <controls> child',
          '<actions> inside <dataSource>',
        ],
        explanation:
          'The <listingToolbar> node assembles the grid toolbar: bookmarks, filters, fulltext search, paging, columns controls, and mass actions for a listing component.',
        reference: 'Frontend Developer Guide: Listing toolbar',
      },
    ],
  }),

  factTemplate({
    id: 'uic-field-formelement',
    domain: 'ui-components',
    difficulty: 'medium',
    tags: [...TAGS, 'form'],
    facts: [
      {
        prompt:
          'In a form UI component <field>, which attribute determines the rendered input control (input, select, checkbox, etc.)?',
        correct: 'formElement',
        distractors: ['inputType', 'control', 'type', 'element', 'widget'],
        explanation:
          'The formElement attribute (e.g. formElement="input" or "select") chooses the control. dataType (text, number, boolean) describes the underlying value type.',
        reference: 'Frontend Developer Guide: Form field',
      },
      {
        prompt:
          'Which UI component element provides the option list (label/value pairs) for a select formElement, often backed by a PHP class?',
        correct: '<options class="Vendor\\Module\\Model\\Source\\MyOptions"/> within the field settings',
        distractors: [
          '<select-source class="..."/>',
          '<values provider="..."/>',
          '<dataSource class="..."/>',
          '<optionProvider model="..."/>',
        ],
        explanation:
          'A select field declares <options> either inline or via a class implementing Magento\\Framework\\Data\\OptionSourceInterface (toOptionArray), supplying label/value pairs.',
        reference: 'Frontend Developer Guide: Field options',
      },
    ],
  }),
];
