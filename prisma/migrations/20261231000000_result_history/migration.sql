-- NULL means history is off. Existing users keep latest-only storage.
ALTER TABLE "SavedResult" ADD COLUMN "history" JSONB, ADD COLUMN "saveId" TEXT;

-- Archive the actual previous row under the same lock as the upsert.
-- The history stays on its parent so removal and account deletion cover it too.
CREATE FUNCTION archive_saved_result() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW."saveId" IS NOT NULL AND NEW."saveId" = OLD."saveId" THEN
    RETURN OLD;
  END IF;
  IF OLD."history" IS NOT NULL THEN
    NEW."history" := (jsonb_build_array(jsonb_strip_nulls(jsonb_build_object(
      'date', (extract(epoch FROM OLD."savedAt") * 1000)::bigint,
      'label', OLD."label",
      'scores', CASE WHEN OLD."label" IS NULL THEN OLD."scores" END
    ))) || OLD."history") - 5;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER saved_result_history BEFORE UPDATE OF "savedAt" ON "SavedResult"
FOR EACH ROW EXECUTE FUNCTION archive_saved_result();
