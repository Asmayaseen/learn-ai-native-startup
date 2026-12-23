-- Non-owner role for the Worker (no BYPASSRLS)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_worker') THEN
    CREATE ROLE app_worker LOGIN NOBYPASSRLS;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  company_id TEXT NOT NULL,
  body TEXT NOT NULL
);

-- Enable AND FORCE row-level security (applies even to table owner)
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- Policy: only rows matching current_setting('app.company_id', true) are visible or writable
DROP POLICY IF EXISTS notes_tenant_isolation ON notes;
CREATE POLICY notes_tenant_isolation ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

GRANT SELECT, INSERT ON notes TO app_worker;
GRANT USAGE, SELECT ON SEQUENCE notes_id_seq TO app_worker;

-- Sample made-up data for two companies
INSERT INTO notes (company_id, body) VALUES
  ('shop-a', 'Shop A: Flour delivery paid on Dec 10'),
  ('shop-b', 'Shop B: Packaging boxes ordered on Dec 11');