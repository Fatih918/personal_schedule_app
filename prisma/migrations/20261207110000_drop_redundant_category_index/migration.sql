-- The unique B-tree index on (user_id, id) already supports user_id lookups.
-- Remove the duplicate standalone index to reduce write amplification.
DROP INDEX IF EXISTS public.category_user_id_idx;
