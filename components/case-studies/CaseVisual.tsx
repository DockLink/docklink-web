import Shot from "@/components/products/Shot";
import { caseShotFor } from "@/components/products/shots";
import type { CaseStudySummary } from "@/lib/cms/types";
import BeforeAfter from "./BeforeAfter";

/**
 * The visual for a case study: the real screenshot once public/screens/case-<slug>.png
 * exists (and is listed in shots.ts), otherwise the before/after diagram built from the
 * study's facts. With neither, nothing: real clients never get a placeholder or a mock.
 */
export default function CaseVisual({
  study,
  modules,
  priority,
  compact,
}: {
  study: CaseStudySummary;
  modules?: string[];
  priority?: boolean;
  compact?: boolean;
}) {
  const shot = caseShotFor(study.slug, study.client);
  if (shot.src) return <Shot shot={shot} priority={priority} />;
  if (!study.beforeItems.length && !study.builtWith) return null;
  return (
    <BeforeAfter
      client={study.client}
      before={study.beforeItems}
      builtWith={study.builtWith}
      after={study.afterLine}
      modules={modules}
      compact={compact}
    />
  );
}
