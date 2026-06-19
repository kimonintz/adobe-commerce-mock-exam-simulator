import { factTemplate, multiTemplate, scenarioVars } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['layout-xml', 'blocks', 'containers'];

/**
 * Domain: Layout, Blocks & Containers.
 * Covers containers vs blocks, referenceBlock/referenceContainer, handles,
 * move/remove/before/after, arguments, and view models.
 */
export const layoutXmlTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'layout-block-vs-container',
    domain: 'layout-xml',
    difficulty: 'easy',
    tags: TAGS,
    facts: [
      {
        prompt: 'In Adobe Commerce layout XML, what is the primary difference between a container and a block?',
        correct:
          'A block is associated with a PHP class and renders a template, while a container only groups and structurally arranges its children with no template of its own.',
        distractors: [
          'A container renders a template while a block only groups children.',
          'Blocks can only be defined in the default handle, containers in any handle.',
          'Containers are tied to a PHP class; blocks are purely structural wrappers.',
          'There is no difference; the tags are interchangeable.',
        ],
        explanation:
          'Blocks have a class (default Magento\\Framework\\View\\Element\\Template) and a template that produces output. Containers are structural\u2014they render their children and can output an HTML wrapper tag, but have no template or business logic.',
        reference: 'Frontend Developer Guide: Layout \u2014 blocks and containers',
      },
      {
        prompt: 'Which attributes can a <container> element define to wrap its output in an HTML tag with a CSS class?',
        correct: 'htmlTag, htmlClass, and htmlId',
        distractors: [
          'tag, class, and id',
          'wrapTag, wrapClass, and wrapId',
          'element, cssClass, and elementId',
          'template, class, and name',
        ],
        explanation:
          'A container can render an HTML wrapper using htmlTag (e.g. "div"), htmlClass, and htmlId attributes. Without htmlTag it renders only its children with no wrapper.',
        reference: 'Frontend Developer Guide: Containers',
      },
    ],
  }),

  factTemplate({
    id: 'layout-reference',
    domain: 'layout-xml',
    difficulty: 'medium',
    tags: [...TAGS, 'reference'],
    facts: [
      {
        prompt:
          'You need to modify an existing block named "product.info.stock.sku" that was declared in another module\u2019s layout. Which element do you use?',
        correct: '<referenceBlock name="product.info.stock.sku">',
        distractors: [
          '<block name="product.info.stock.sku">',
          '<referenceContainer name="product.info.stock.sku">',
          '<updateBlock name="product.info.stock.sku">',
          '<block ref="product.info.stock.sku">',
        ],
        explanation:
          'Use <referenceBlock name="..."> to update a block that already exists (re-declared elsewhere). <block> would attempt to create a new one. referenceContainer is for containers, not blocks.',
        reference: 'Frontend Developer Guide: referenceBlock and referenceContainer',
      },
      {
        prompt:
          'A block is currently visible but you must hide it from a specific page type without deleting the template. Which is the most appropriate layout instruction?',
        correct: '<referenceBlock name="block.name" remove="true"/>',
        distractors: [
          '<block name="block.name" display="false"/>',
          '<referenceBlock name="block.name" visible="false"/>',
          '<remove block="block.name"/>',
          '<referenceContainer name="block.name" disabled="true"/>',
        ],
        explanation:
          'Setting remove="true" on a referenceBlock (or referenceContainer) removes the element and its children from the layout for that handle. The legacy <remove> tag is deprecated.',
        reference: 'Frontend Developer Guide: Remove elements',
      },
    ],
  }),

  factTemplate({
    id: 'layout-move-order',
    domain: 'layout-xml',
    difficulty: 'medium',
    tags: [...TAGS, 'move', 'order'],
    facts: [
      {
        prompt:
          'Which single layout instruction moves an existing element to a new parent and repositions it after a sibling, in one step?',
        correct: '<move element="some.block" destination="new.parent" after="sibling.block"/>',
        distractors: [
          '<referenceBlock name="some.block" destination="new.parent"/>',
          '<reorder element="some.block" parent="new.parent" position="after"/>',
          '<relocate block="some.block" to="new.parent"/>',
          '<block name="some.block" move="new.parent" after="sibling.block"/>',
        ],
        explanation:
          'The <move> directive changes an element\u2019s parent (destination) and can simultaneously set before/after among its new siblings. It also lets you rename via the alias attribute.',
        reference: 'Frontend Developer Guide: Move elements',
      },
      {
        prompt:
          'Inside a parent element, what does specifying before="-" on a child block do?',
        correct: 'It positions the child as the first element among its siblings.',
        distractors: [
          'It positions the child as the last element among its siblings.',
          'It removes any ordering and uses declaration order.',
          'It places the child immediately before the previously declared block.',
          'It is invalid; "-" is not an allowed value.',
        ],
        explanation:
          'before="-" makes an element render first within its parent, and after="-" makes it render last. Otherwise before/after take a sibling element name.',
        reference: 'Frontend Developer Guide: Set element order',
      },
    ],
  }),

  factTemplate({
    id: 'layout-handles',
    domain: 'layout-xml',
    difficulty: 'medium',
    tags: [...TAGS, 'handles'],
    facts: [
      {
        prompt:
          'Which layout handle applies to every storefront page and is the right place to add globally-present elements?',
        correct: 'default',
        distractors: ['global', 'all', 'base', 'frontend_all', 'page_default'],
        explanation:
          'The default handle is merged into every page. Page-type handles (e.g. catalog_product_view) and page-layout handles are merged on top of it.',
        reference: 'Frontend Developer Guide: Layout handles',
      },
      {
        prompt:
          'A controller action renders a page. How is its default page-specific layout handle named?',
        correct: 'By the route id, controller, and action, e.g. catalog_product_view.',
        distractors: [
          'Always just the module name, e.g. catalog.',
          'By the full PHP class name of the controller.',
          'By the URL key configured in the CMS.',
          'By a random hash generated at runtime.',
        ],
        explanation:
          'A page action\u2019s handle follows the pattern <routeId>_<controller>_<action> (lowercase), such as catalog_product_view or checkout_cart_index.',
        reference: 'Frontend Developer Guide: Layout handles',
      },
    ],
  }),

  factTemplate({
    id: 'layout-arguments-viewmodel',
    domain: 'layout-xml',
    difficulty: 'hard',
    tags: [...TAGS, 'view-model', 'arguments'],
    facts: [
      {
        prompt:
          'What is the recommended way to pass reusable presentation logic to a block\u2019s template without subclassing the block?',
        code: '<block class="Magento\\Framework\\View\\Element\\Template" name="example" template="{{Vendor}}_Module::example.phtml">\n    <arguments>\n        <argument name="view_model" xsi:type="object">{{Vendor}}\\Module\\ViewModel\\Example</argument>\n    </arguments>\n</block>',
        codeLanguage: 'xml',
        correct:
          'Inject a view model (ArgumentInterface implementation) via an <argument name="view_model" xsi:type="object"> and call $block->getViewModel() in the template.',
        distractors: [
          'Add the logic to the block\u2019s template directly using inline PHP.',
          'Create a plugin on Magento\\Framework\\View\\Element\\Template.',
          'Pass it through di.xml as a constructor argument of Template.',
          'Use a layout <referenceBlock> with a helper attribute.',
        ],
        explanation:
          'View models are POPOs implementing Magento\\Framework\\View\\Element\\Block\\ArgumentInterface. They are injected as block arguments and accessed in templates, keeping logic out of blocks and avoiding subclassing.',
        reference: 'Frontend Developer Guide: View models',
      },
      {
        prompt:
          'How do you pass a simple string argument named "title" to a block in layout XML?',
        correct: '<argument name="title" xsi:type="string">My Title</argument>',
        distractors: [
          '<argument name="title" type="text">My Title</argument>',
          '<param name="title">My Title</param>',
          '<data key="title">My Title</data>',
          '<argument name="title" xsi:type="object">My Title</argument>',
        ],
        explanation:
          'Arguments use xsi:type to declare their type (string, boolean, number, array, object, helper, etc.). The block reads it with $block->getData(\'title\') or a matching getter.',
        reference: 'Frontend Developer Guide: Block arguments',
      },
    ],
    vars: scenarioVars,
  }),

  multiTemplate({
    id: 'layout-multi-truths',
    domain: 'layout-xml',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about layout XML are correct?',
        corrects: [
          'referenceBlock is used to modify an already-declared block.',
          'A container groups child elements and can render an optional HTML wrapper tag.',
          'The <move> instruction can change an element\u2019s parent and ordering at once.',
          'remove="true" removes an element and its children for that handle.',
          'before="-" / after="-" position an element first / last among siblings.',
        ],
        distractors: [
          'Blocks cannot have templates; only containers render output.',
          'Layout handles are configured exclusively in di.xml.',
          'A new <block> declaration is required to hide an existing block.',
          'Containers must always declare a PHP class.',
        ],
        explanation:
          'These reflect core layout behavior: referenceBlock edits existing blocks, containers wrap children, move relocates+reorders, remove="true" deletes elements, and "-" anchors ordering.',
        reference: 'Frontend Developer Guide: Layout instructions',
      },
    ],
  }),

  factTemplate({
    id: 'layout-file-locations',
    domain: 'layout-xml',
    difficulty: 'medium',
    tags: [...TAGS, 'files'],
    facts: [
      {
        prompt:
          'In which directory does a module place a layout file that adds to an existing handle such as catalog_product_view.xml?',
        correct: 'view/frontend/layout/',
        distractors: [
          'view/frontend/page_layout/',
          'etc/frontend/layout/',
          'view/frontend/templates/',
          'view/frontend/ui_component/',
        ],
        explanation:
          'Layout XML files live in view/<area>/layout/. Files named after a handle (e.g. catalog_product_view.xml) are merged into that handle. Page layouts (1column, 2columns-left) live in view/<area>/page_layout/.',
        reference: 'Frontend Developer Guide: Layout file types',
      },
      {
        prompt:
          'What is the difference between a layout file in view/frontend/layout/ and one in view/frontend/page_layout/?',
        correct:
          'page_layout files define the overall page structure (columns/root containers); layout files add or modify blocks and containers within a handle.',
        distractors: [
          'They are identical; the folder name is cosmetic.',
          'layout/ files define page structure; page_layout/ files add blocks.',
          'page_layout/ is for adminhtml only.',
          'layout/ files cannot reference containers.',
        ],
        explanation:
          'Page layouts (e.g. empty, 1column, 2columns-left) declare the high-level container skeleton via <layout>/<referenceContainer>; ordinary layout handle files populate that skeleton with blocks and containers.',
        reference: 'Frontend Developer Guide: Page layout vs layout',
      },
      {
        prompt:
          'Which root element wraps the instructions in a standard layout handle file (e.g. catalog_product_view.xml)?',
        code: '<?xml version="1.0"?>\n<page xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n      layout="1column"\n      xsi:noNamespaceSchemaLocation="urn:magento:framework:View/Layout/etc/page_configuration.xsd">\n    <body>\n        <!-- instructions -->\n    </body>\n</page>',
        codeLanguage: 'xml',
        correct: '<page> with a <body> child containing the instructions',
        distractors: [
          '<layout> with a <container> child',
          '<config> with a <blocks> child',
          '<handle> with a <body> child',
          '<root> with a <reference> child',
        ],
        explanation:
          'Page configuration files use the root <page> element (which can set the layout attribute) and place block/container instructions inside <body>. The <head> section configures assets/meta.',
        reference: 'Frontend Developer Guide: Page configuration structure',
      },
    ],
  }),

  factTemplate({
    id: 'layout-head-assets',
    domain: 'layout-xml',
    difficulty: 'medium',
    tags: [...TAGS, 'head', 'assets'],
    facts: [
      {
        prompt:
          'Within the <head> of a page configuration, which element adds a CSS file to the page?',
        code: '<head>\n    <css src="{{Vendor}}_Module::css/custom.css"/>\n</head>',
        codeLanguage: 'xml',
        correct: '<css src="Vendor_Module::css/custom.css"/>',
        distractors: [
          '<link rel="stylesheet" src="..."/>',
          '<style src="..."/>',
          '<asset type="css" src="..."/>',
          '<script src="...css"/>',
        ],
        explanation:
          'The <css> element in <head> adds a stylesheet. <link> can add CSS or JS by extension, and <script> adds JavaScript. The src uses the Vendor_Module::path notation.',
        reference: 'Frontend Developer Guide: Include static resources in head',
      },
      {
        prompt: 'Which <head> element removes a static asset (CSS/JS) that a parent or module added?',
        correct: '<remove src="Magento_Theme::css/something.css"/>',
        distractors: [
          '<css src="..." remove="true"/>',
          '<delete src="..."/>',
          '<exclude src="..."/>',
          '<referenceCss src="..." remove="true"/>',
        ],
        explanation:
          'Inside <head>, the <remove src="..."/> instruction removes a previously added asset by its src path, useful for stripping inherited CSS/JS you do not want.',
        reference: 'Frontend Developer Guide: Remove static resources',
      },
    ],
  }),

  factTemplate({
    id: 'layout-block-template-attr',
    domain: 'layout-xml',
    difficulty: 'easy',
    tags: [...TAGS, 'block'],
    vars: scenarioVars,
    facts: [
      {
        prompt:
          'In a <block> declaration, what value format does the template attribute use to point at a PHTML file?',
        code: '<block class="Magento\\Framework\\View\\Element\\Template"\n       name="example"\n       template="{{Vendor}}_Module::content/example.phtml"/>',
        codeLanguage: 'xml',
        correct: 'Vendor_Module::path/relative/to/templates.phtml',
        distractors: [
          'An absolute filesystem path to the .phtml file',
          'view/frontend/templates/path/example.phtml',
          'Vendor/Module/example (no .phtml extension)',
          'A URL to the compiled template in pub/static',
        ],
        explanation:
          'Templates are referenced as Vendor_Module::relative/path.phtml, where the path is relative to the module\u2019s view/<area>/templates directory. The fallback resolves the actual file.',
        reference: 'Frontend Developer Guide: Assign templates to blocks',
      },
      {
        prompt:
          'What is the default block class used when you declare a <block> without specifying a class attribute that renders a template?',
        correct: 'Magento\\Framework\\View\\Element\\Template',
        distractors: [
          'Magento\\Framework\\View\\Element\\AbstractBlock',
          'Magento\\Backend\\Block\\Template',
          'Magento\\Framework\\View\\Element\\Text',
          'Magento\\Cms\\Block\\Block',
        ],
        explanation:
          'Magento\\Framework\\View\\Element\\Template is the standard block class for rendering a PHTML template; most simple blocks either use it directly or extend it.',
        reference: 'Frontend Developer Guide: Blocks',
      },
    ],
  }),

  factTemplate({
    id: 'layout-argument-types',
    domain: 'layout-xml',
    difficulty: 'hard',
    tags: [...TAGS, 'arguments'],
    facts: [
      {
        prompt:
          'Which xsi:type would you use to pass a list of values as a block argument in layout XML?',
        code: '<argument name="options" xsi:type="array">\n    <item name="first" xsi:type="string">A</item>\n    <item name="second" xsi:type="string">B</item>\n</argument>',
        codeLanguage: 'xml',
        correct: 'array (with nested <item> elements)',
        distractors: ['list', 'collection', 'object', 'json'],
        explanation:
          'xsi:type="array" defines a structured argument whose entries are nested <item> elements, each with their own name and xsi:type. The block reads it as a PHP array.',
        reference: 'Frontend Developer Guide: Argument types',
      },
      {
        prompt:
          'You need to pass the result of a helper method as a block argument. Which xsi:type supports this?',
        correct: 'helper (xsi:type="helper" helper="Vendor\\Module\\Helper\\Data::methodName")',
        distractors: [
          'method',
          'callback',
          'service',
          'object with a method attribute',
        ],
        explanation:
          'xsi:type="helper" lets an argument resolve to the return value of a helper class method specified via the helper="Class::method" attribute.',
        reference: 'Frontend Developer Guide: Argument types',
      },
    ],
  }),
];
