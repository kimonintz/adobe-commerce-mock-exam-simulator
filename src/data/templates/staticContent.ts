import { factTemplate, multiTemplate } from './factory';
import type { QuestionTemplate } from './types';

const TAGS = ['static-content', 'deployment', 'cli'];

/**
 * Domain: Static Content Deployment.
 * Covers setup:static-content:deploy strategies and flags, the pub/static
 * structure, static content signing, and per-mode behavior.
 */
export const staticContentTemplates: QuestionTemplate[] = [
  factTemplate({
    id: 'scd-command',
    domain: 'static-content',
    difficulty: 'easy',
    tags: TAGS,
    facts: [
      {
        prompt: 'Which CLI command deploys static view files to pub/static?',
        correct: 'bin/magento setup:static-content:deploy',
        distractors: [
          'bin/magento static:content:deploy',
          'bin/magento setup:deploy:static-content',
          'bin/magento deploy:static-content',
          'bin/magento setup:static:deploy',
        ],
        explanation:
          'setup:static-content:deploy (alias: bin/magento s:s:d) compiles and copies static view files into pub/static for the configured areas, themes, and locales.',
        reference: 'Frontend Developer Guide: Deploy static view files',
      },
      {
        prompt:
          'In which deploy mode does Adobe Commerce generate static files on-the-fly (on first request) rather than requiring a deploy step?',
        correct: 'developer mode',
        distractors: ['production mode', 'default mode only', 'maintenance mode', 'compact mode'],
        explanation:
          'In developer mode, static files are materialized on demand via symlinks/generation as pages are requested. In production mode you must pre-deploy with setup:static-content:deploy.',
        reference: 'Frontend Developer Guide: Static files & modes',
      },
    ],
  }),

  factTemplate({
    id: 'scd-strategies',
    domain: 'static-content',
    difficulty: 'hard',
    tags: [...TAGS, 'strategy'],
    facts: [
      {
        prompt:
          'setup:static-content:deploy supports multiple deployment strategies via the -s flag. Which set lists valid strategies?',
        correct: 'standard, quick, and compact',
        distractors: [
          'full, partial, and incremental',
          'fast, slow, and balanced',
          'single, multi, and parallel',
          'developer, default, and production',
        ],
        explanation:
          'The -s/--strategy option accepts standard (deploy every theme/locale combination), quick (default; deduplicates and skips unchanged), and compact (maximizes deduplication via symlinks to save space).',
        reference: 'Frontend Developer Guide: Deployment strategies',
      },
      {
        prompt: 'What does the "quick" deployment strategy optimize compared to "standard"?',
        correct: 'It reduces deploy time by deduplicating identical files across themes/locales instead of regenerating every combination.',
        distractors: [
          'It skips JavaScript and only deploys CSS.',
          'It deploys only the default theme.',
          'It compiles LESS on the client side.',
          'It disables static content signing.',
        ],
        explanation:
          'quick (the default strategy) speeds up deployment by detecting duplicate files and avoiding redundant generation, unlike standard which processes each theme/locale fully.',
        reference: 'Frontend Developer Guide: Deployment strategies',
      },
    ],
  }),

  factTemplate({
    id: 'scd-structure-signing',
    domain: 'static-content',
    difficulty: 'medium',
    tags: [...TAGS, 'pub-static', 'signing'],
    facts: [
      {
        prompt:
          'What does "static content signing" (the version prefix like /static/version1700000000/) provide?',
        correct: 'Cache busting\u2014changing the version invalidates browser/CDN caches so updated assets are fetched.',
        distractors: [
          'Cryptographic signing to prevent file tampering.',
          'Compression of static assets.',
          'Authentication of admin users.',
          'Minification of JavaScript bundles.',
        ],
        explanation:
          'The version directory (deployed_version.txt) is a cache-busting token. Bumping it forces clients and CDNs to request fresh assets after a deploy. It is not a security signature.',
        reference: 'Frontend Developer Guide: Static content signing',
      },
      {
        prompt: 'Under pub/static, how are deployed frontend files organized?',
        correct: 'pub/static/<area>/<Vendor>/<theme>/<locale>/ (e.g. frontend/Magento/luma/en_US)',
        distractors: [
          'pub/static/<theme>/<area>/<locale>/',
          'pub/static/<Vendor>/<area>/<locale>/<theme>/',
          'pub/static/<locale>/<area>/<Vendor>/<theme>/',
          'pub/static/themes/<theme>/',
        ],
        explanation:
          'Deployed assets are namespaced by area, vendor, theme, and locale, e.g. pub/static/frontend/Magento/luma/en_US, which mirrors how the fallback resolves source files.',
        reference: 'Frontend Developer Guide: pub/static structure',
      },
    ],
  }),

  factTemplate({
    id: 'scd-flags',
    domain: 'static-content',
    difficulty: 'medium',
    tags: [...TAGS, 'flags'],
    facts: [
      {
        prompt:
          'Which flag restricts setup:static-content:deploy to specific locales such as en_US and fr_FR?',
        code: 'bin/magento setup:static-content:deploy en_US fr_FR',
        codeLanguage: 'bash',
        correct: 'You pass the locale codes as positional arguments after the command.',
        distractors: [
          'You must use --locale=en_US,fr_FR.',
          'You set them with -t en_US fr_FR.',
          'Locales cannot be filtered; all are always deployed.',
          'You use --language en_US fr_FR.',
        ],
        explanation:
          'Locales are provided as positional arguments (e.g. setup:static-content:deploy en_US fr_FR). The --theme/-t and --area/-a options further narrow the scope.',
        reference: 'Frontend Developer Guide: SCD options',
      },
      {
        prompt:
          'Which option forces deployment to run even when the application is in developer mode?',
        correct: '-f (--force)',
        distractors: ['-d (--developer)', '-r (--run)', '--ignore-mode', '-x (--execute)'],
        explanation:
          'By default SCD refuses to run in developer mode (files are generated on demand). The -f/--force flag overrides this and deploys anyway.',
        reference: 'Frontend Developer Guide: SCD options',
      },
    ],
  }),

  multiTemplate({
    id: 'scd-multi-truths',
    domain: 'static-content',
    difficulty: 'hard',
    tags: [...TAGS, 'concepts'],
    facts: [
      {
        prompt: 'Which statements about static content deployment are correct?',
        corrects: [
          'setup:static-content:deploy compiles assets into pub/static.',
          'In developer mode static files are generated on demand.',
          'quick, standard, and compact are valid deployment strategies.',
          'Static content signing is a cache-busting version token, not a security feature.',
          'Locales can be passed as positional arguments to limit the deploy.',
        ],
        distractors: [
          'Production mode generates static files on the first request automatically.',
          'Static content signing cryptographically protects files from tampering.',
          'The only valid strategies are full and partial.',
          'pub/static source files should be edited directly to change a theme.',
        ],
        explanation:
          'SCD deploys to pub/static; developer mode generates on demand; valid strategies are standard/quick/compact; signing busts caches; locales are positional args.',
        reference: 'Frontend Developer Guide: Static content deployment',
      },
    ],
  }),

  factTemplate({
    id: 'scd-more-flags',
    domain: 'static-content',
    difficulty: 'medium',
    tags: [...TAGS, 'flags'],
    facts: [
      {
        prompt:
          'Which option limits setup:static-content:deploy to a specific theme?',
        code: 'bin/magento setup:static-content:deploy --theme Magento/luma',
        codeLanguage: 'bash',
        correct: '--theme (or -t)',
        distractors: ['--design', '--skin', '--frontend', '--scope'],
        explanation:
          'The --theme/-t option restricts deployment to one or more themes (e.g. Magento/luma), reducing time when you only changed a single theme.',
        reference: 'Frontend Developer Guide: SCD options',
      },
      {
        prompt:
          'Which option excludes specific themes from a static content deploy?',
        correct: '--exclude-theme',
        distractors: ['--no-theme', '--skip-theme', '--ignore-theme', '--without-theme'],
        explanation:
          'You can include themes with --theme or exclude them with --exclude-theme (similarly --exclude-language / --exclude-area), giving fine-grained control over what is deployed.',
        reference: 'Frontend Developer Guide: SCD options',
      },
      {
        prompt:
          'Which option controls how many parallel processes static content deployment uses to speed things up?',
        correct: '--jobs (or -j)',
        distractors: ['--threads', '--workers', '--parallel', '--procs'],
        explanation:
          'The --jobs/-j option sets the number of parallel processes for deployment, which can significantly reduce deploy time on multi-core servers.',
        reference: 'Frontend Developer Guide: SCD performance',
      },
    ],
  }),

  factTemplate({
    id: 'scd-version-mode',
    domain: 'static-content',
    difficulty: 'hard',
    tags: [...TAGS, 'versioning'],
    facts: [
      {
        prompt:
          'Which file records the current static content version (the cache-busting token) after a deploy?',
        correct: 'pub/static/deployed_version.txt',
        distractors: [
          'pub/static/version.txt',
          'app/etc/static_version.php',
          'var/static_version',
          'generated/version.txt',
        ],
        explanation:
          'deployed_version.txt under pub/static holds the version value used to build the /static/version<value>/ path prefix that busts client and CDN caches.',
        reference: 'Frontend Developer Guide: Static content signing',
      },
      {
        prompt:
          'In production mode, what happens if static files are missing for a requested asset and signing is enabled?',
        correct:
          'The asset is not generated on the fly; you must run setup:static-content:deploy, otherwise the file 404s.',
        distractors: [
          'Magento compiles it in the browser via less.js.',
          'Magento regenerates it automatically on first request.',
          'The request falls back to developer mode for that file.',
          'The asset is served unversioned from app/design.',
        ],
        explanation:
          'Production mode never generates static files on demand. Missing assets must be deployed via setup:static-content:deploy; otherwise they return 404.',
        reference: 'Frontend Developer Guide: Static files & modes',
      },
      {
        prompt:
          'Where is the "Sign Static Files" (static content signing) toggle located in the Admin?',
        correct: 'Stores \u2192 Configuration \u2192 Advanced \u2192 Developer \u2192 Static Files Settings',
        distractors: [
          'Content \u2192 Design \u2192 Configuration',
          'System \u2192 Cache Management',
          'Stores \u2192 Configuration \u2192 General \u2192 Web',
          'System \u2192 Tools \u2192 Index Management',
        ],
        explanation:
          'Static content signing is toggled under Stores \u2192 Configuration \u2192 Advanced \u2192 Developer \u2192 Static Files Settings (the Developer section is only visible in developer/default mode).',
        reference: 'Frontend Developer Guide: Static Files Settings',
      },
    ],
  }),
];
