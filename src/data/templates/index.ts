import type { DomainId } from '@/types';
import type { QuestionTemplate } from './types';
import { themeTemplates } from './themes';
import { layoutXmlTemplates } from './layoutXml';
import { requireJsTemplates } from './requireJs';
import { knockoutTemplates } from './knockout';
import { lessTemplates } from './less';
import { uiComponentTemplates } from './uiComponents';
import { staticContentTemplates } from './staticContent';
import { devToolsTemplates } from './devTools';

/** The full registry of question templates across every AD0-E726 domain. */
export const TEMPLATES: QuestionTemplate[] = [
  ...themeTemplates,
  ...layoutXmlTemplates,
  ...requireJsTemplates,
  ...knockoutTemplates,
  ...lessTemplates,
  ...uiComponentTemplates,
  ...staticContentTemplates,
  ...devToolsTemplates,
];

/** Templates grouped by domain for fast, weighted sampling. */
export const TEMPLATES_BY_DOMAIN: Record<DomainId, QuestionTemplate[]> = TEMPLATES.reduce(
  (acc, t) => {
    (acc[t.domain] ??= []).push(t);
    return acc;
  },
  {} as Record<DomainId, QuestionTemplate[]>,
);

export type { QuestionTemplate } from './types';
