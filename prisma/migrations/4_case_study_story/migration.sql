-- Case studies: structured facts for the redesigned pages (CASE-STUDIES-PLAN.md, 0.1).
-- Every column is optional with an empty default, so existing rows stay valid and
-- the matching page section simply hides until the field is filled in.

ALTER TABLE "case_studies"
    ADD COLUMN "built_with" TEXT NOT NULL DEFAULT '',
    ADD COLUMN "modules" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    ADD COLUMN "before_items" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    ADD COLUMN "after_line" TEXT NOT NULL DEFAULT '',
    ADD COLUMN "timeline" JSONB NOT NULL DEFAULT '[]'::jsonb,
    ADD COLUMN "team_size" TEXT NOT NULL DEFAULT '';

-- What the client runs on: a product or service slug, or empty when not set.
ALTER TABLE "case_studies"
    ADD CONSTRAINT "case_studies_built_with_check"
    CHECK (built_with IN ('', 'erp', 'pos', 'doctor', 'software', 'web', 'mobile'));

ALTER TABLE "case_studies"
    ADD CONSTRAINT "case_studies_timeline_is_array"
    CHECK (jsonb_typeof(timeline) = 'array');
