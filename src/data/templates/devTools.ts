import { factTemplate, multiTemplate } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['dev-tools', 'cli', 'workflow'];

/**
 * Domain: Developer Tools & Workflow.
 * Covers deploy modes, cache management, Grunt for LESS, template path hints,
 * and the CLI frontend workflow.
 */
export const devToolsTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'dev-modes',
    domain: 'dev-tools',
    difficulty: 'easy',
    tags: TAGS,
    facts: [
      {
        prompt: 'Which command displays the current application deploy mode?',
        correct: 'bin/magento deploy:mode:show',
        distractors: [
          'bin/magento mode:show',
          'bin/magento deploy:mode:get',
          'bin/magento app:mode:status',
          'bin/magento config:mode:show',
        ],
        explanation:
          'deploy:mode:show prints the current mode (default, developer, or production). Use deploy:mode:set <mode> to change it.',
        reference: 'Frontend Developer Guide: Deploy modes',
      },
      {
        prompt:
          'Which deploy mode disables error display, pre-generates code and static files, and is intended for live sites?',
        correct: 'production',
        distractors: ['developer', 'default', 'maintenance', 'staging'],
        explanation:
          'production mode is optimized for performance and security: verbose errors are hidden, code is generated ahead of time, and static content must be pre-deployed.',
        reference: 'Frontend Developer Guide: Deploy modes',
      },
      {
        prompt:
          'In which mode are exceptions shown in the browser and static files generated on demand, making it ideal for development?',
        correct: 'developer',
        distractors: ['production', 'default', 'debug', 'test'],
        explanation:
          'developer mode surfaces detailed errors, generates static assets on the fly, and skips heavy caching/precompilation\u2014convenient while building a theme.',
        reference: 'Frontend Developer Guide: Deploy modes',
      },
    ],
  }),

  factTemplate({
    id: 'dev-cache',
    domain: 'dev-tools',
    difficulty: 'medium',
    tags: [...TAGS, 'cache'],
    facts: [
      {
        prompt:
          'After editing layout XML you do not see your changes. Which command clears the relevant cache?',
        correct: 'bin/magento cache:clean (e.g. cache:clean layout full_page)',
        distractors: [
          'bin/magento cache:reset',
          'bin/magento cache:purge',
          'bin/magento cache:rebuild',
          'bin/magento layout:refresh',
        ],
        explanation:
          'cache:clean removes invalidated cache entries (optionally for specific types like layout, full_page, block_html). cache:flush wipes the entire cache storage including non-Magento entries.',
        reference: 'Frontend Developer Guide: Cache management',
      },
      {
        prompt: 'What is the difference between bin/magento cache:clean and cache:flush?',
        correct:
          'cache:clean removes only items tagged by Magento for the given types; cache:flush purges the entire cache storage, affecting all data in it.',
        distractors: [
          'They are identical aliases.',
          'cache:clean wipes everything; cache:flush only invalidates types.',
          'cache:flush only works in production mode.',
          'cache:clean recompiles LESS; cache:flush does not.',
        ],
        explanation:
          'cache:clean is the targeted, safe option (Magento-tagged entries). cache:flush is heavier\u2014it empties the whole storage backend, including data other applications may share.',
        reference: 'Frontend Developer Guide: Cache management',
      },
    ],
  }),

  factTemplate({
    id: 'dev-grunt',
    domain: 'dev-tools',
    difficulty: 'medium',
    tags: [...TAGS, 'grunt'],
    facts: [
      {
        prompt:
          'During theme development with client-side LESS compilation, which Grunt task watches files and recompiles LESS automatically?',
        correct: 'grunt watch',
        distractors: ['grunt build', 'grunt deploy', 'grunt compile', 'grunt less:prod'],
        explanation:
          'grunt watch monitors LESS/JS changes and recompiles + live-reloads during development. grunt exec, clean, and less tasks set up and compile a theme.',
        reference: 'Frontend Developer Guide: Compile LESS with Grunt',
      },
      {
        prompt:
          'Before using Grunt with a custom theme, which Grunt task registers the theme so it can be compiled?',
        correct: 'grunt exec:<theme> (after adding the theme to dev/tools/grunt/configs/themes.js)',
        distractors: [
          'grunt init:<theme>',
          'grunt register:<theme>',
          'grunt theme:add <theme>',
          'grunt setup:<theme>',
        ],
        explanation:
          'You add the theme to themes.js, then run grunt exec:<theme> to symlink/prepare it, followed by grunt less:<theme> and grunt watch for ongoing compilation.',
        reference: 'Frontend Developer Guide: Grunt configuration',
      },
    ],
  }),

  factTemplate({
    id: 'dev-hints',
    domain: 'dev-tools',
    difficulty: 'medium',
    tags: [...TAGS, 'debug'],
    facts: [
      {
        prompt:
          'Which CLI command enables template path hints on the storefront for debugging which templates render where?',
        correct: 'bin/magento dev:template-hints:enable',
        distractors: [
          'bin/magento dev:hints:enable',
          'bin/magento template:hints:on',
          'bin/magento dev:template:show',
          'bin/magento debug:templates:enable',
        ],
        explanation:
          'dev:template-hints:enable (with a matching disable) turns on storefront template path hints, which can also be toggled in Admin under Stores \u2192 Configuration \u2192 Advanced \u2192 Developer (visible in developer mode).',
        reference: 'Frontend Developer Guide: Template path hints',
      },
    ],
  }),

  multiTemplate({
    id: 'dev-multi-truths',
    domain: 'dev-tools',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about Adobe Commerce developer tooling are correct?',
        corrects: [
          'developer mode shows detailed errors and generates static files on demand.',
          'production mode hides errors and requires pre-deployed static content.',
          'cache:clean targets Magento-tagged entries while cache:flush empties the whole storage.',
          'grunt watch recompiles LESS automatically during development.',
          'Template path hints help identify which templates render a page.',
        ],
        distractors: [
          'cache:flush only removes Magento-tagged entries, leaving the rest intact.',
          'production mode compiles LESS in the browser by default.',
          'grunt watch is required in production for live compilation.',
          'deploy:mode:set cannot change between developer and production.',
        ],
        explanation:
          'These reflect correct workflow knowledge: mode behaviors, the clean/flush distinction, Grunt watch for dev LESS, and template hints for debugging.',
        reference: 'Frontend Developer Guide: Developer tools',
      },
    ],
  }),

  factTemplate({
    id: 'dev-cli-essentials',
    domain: 'dev-tools',
    difficulty: 'medium',
    tags: [...TAGS, 'cli'],
    facts: [
      {
        prompt:
          'After adding a new module or changing DI, which command compiles generated code and DI for production?',
        correct: 'bin/magento setup:di:compile',
        distractors: [
          'bin/magento setup:compile',
          'bin/magento di:generate',
          'bin/magento setup:code:compile',
          'bin/magento compile:di',
        ],
        explanation:
          'setup:di:compile generates code (factories, proxies, interceptors) and compiles the dependency injection configuration. It is required before/after switching to production mode.',
        reference: 'Frontend Developer Guide: CLI',
      },
      {
        prompt:
          'Which command flushes and regenerates all caches AND is commonly run after deploying changes?',
        correct: 'bin/magento cache:flush',
        distractors: [
          'bin/magento cache:enable',
          'bin/magento cache:status',
          'bin/magento setup:cache',
          'bin/magento cache:warm',
        ],
        explanation:
          'cache:flush purges the entire cache storage. cache:clean is the lighter, targeted option; cache:status lists cache types and cache:enable/disable toggle them.',
        reference: 'Frontend Developer Guide: Cache CLI',
      },
      {
        prompt:
          'Which command regenerates the var/view_preprocessed and pub/static directories from scratch after manual file changes (commonly paired with clearing generated/)?',
        correct: 'Remove pub/static and var/view_preprocessed, then run setup:static-content:deploy',
        distractors: [
          'bin/magento static:refresh',
          'bin/magento setup:upgrade --static',
          'bin/magento deploy:static:reset',
          'bin/magento cache:clean static',
        ],
        explanation:
          'A common reset workflow is to delete generated assets (pub/static/frontend, var/view_preprocessed, generated/) and redeploy static content, ensuring stale compiled files do not linger.',
        reference: 'Frontend Developer Guide: Clear generated static view files',
      },
    ],
  }),

  factTemplate({
    id: 'dev-modes-deep',
    domain: 'dev-tools',
    difficulty: 'hard',
    tags: [...TAGS, 'modes'],
    facts: [
      {
        prompt:
          'Which command switches the application into production mode (and triggers compilation/static deploy)?',
        correct: 'bin/magento deploy:mode:set production',
        distractors: [
          'bin/magento mode:set production',
          'bin/magento deploy:production',
          'bin/magento app:mode:production',
          'bin/magento set:mode production',
        ],
        explanation:
          'deploy:mode:set production switches mode; it compiles DI and deploys static content as part of the transition (unless skipped with --skip-compilation).',
        reference: 'Frontend Developer Guide: Set deploy mode',
      },
      {
        prompt:
          'In which mode are var/view_preprocessed and on-the-fly file materialization used, with symlinks from pub/static to source files?',
        correct: 'developer mode',
        distractors: ['production mode', 'default mode', 'maintenance mode', 'compiled mode'],
        explanation:
          'Developer mode materializes static files on demand (often via symlinks) and uses var/view_preprocessed for compiled LESS, enabling a fast edit/refresh loop.',
        reference: 'Frontend Developer Guide: Deploy modes',
      },
      {
        prompt:
          'Which configuration toggle (Admin) lets template path hints also display block class names?',
        correct: 'Stores \u2192 Configuration \u2192 Advanced \u2192 Developer \u2192 Debug \u2192 Add Block Names to Hints',
        distractors: [
          'Stores \u2192 Configuration \u2192 General \u2192 Design \u2192 Block Hints',
          'System \u2192 Cache Management \u2192 Block HTML',
          'Content \u2192 Design \u2192 Configuration \u2192 Hints',
          'Stores \u2192 Configuration \u2192 Advanced \u2192 System \u2192 Debug',
        ],
        explanation:
          'Under Advanced \u2192 Developer \u2192 Debug you enable Template Path Hints and the companion "Add Block Names to Hints" option, both visible only in developer mode.',
        reference: 'Frontend Developer Guide: Debugging',
      },
    ],
  }),

  factTemplate({
    id: 'dev-grunt-config',
    domain: 'dev-tools',
    difficulty: 'medium',
    tags: [...TAGS, 'grunt'],
    facts: [
      {
        prompt:
          'Before running Grunt for the first time on a Magento project, which files do you typically copy from their .sample versions in the project root?',
        correct: 'package.json.sample, Gruntfile.js.sample, and grunt-config.json.sample',
        distractors: [
          'composer.json.sample and env.php.sample',
          'webpack.config.sample and babel.sample',
          'theme.xml.sample and view.xml.sample',
          'requirejs-config.js.sample only',
        ],
        explanation:
          'You copy package.json.sample \u2192 package.json, Gruntfile.js.sample \u2192 Gruntfile.js, and grunt-config.json.sample \u2192 grunt-config.json, then run npm install to set up Grunt tooling.',
        reference: 'Frontend Developer Guide: Install Grunt',
      },
      {
        prompt:
          'Which Grunt task cleans previously generated static files for a theme before recompiling?',
        correct: 'grunt clean:<theme>',
        distractors: ['grunt reset:<theme>', 'grunt purge:<theme>', 'grunt flush:<theme>', 'grunt wipe:<theme>'],
        explanation:
          'grunt clean:<theme> removes generated theme files (in pub/static and var) so the next grunt less:<theme> compiles fresh output.',
        reference: 'Frontend Developer Guide: Grunt tasks',
      },
    ],
  }),
];
