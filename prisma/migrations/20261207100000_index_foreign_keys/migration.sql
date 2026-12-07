-- Add indexes to support foreign-key checks and avoid scans on referenced rows.
CREATE INDEX IF NOT EXISTS schedule_definition_category_id_idx
  ON public.schedule_definition (category_id);

CREATE INDEX IF NOT EXISTS activity_occurrence_schedule_rule_id_idx
  ON public.activity_occurrence (schedule_rule_id);
