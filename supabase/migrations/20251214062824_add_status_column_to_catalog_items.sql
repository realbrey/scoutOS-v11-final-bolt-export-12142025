/*
  # Add Status Column to Catalog Items

  1. Changes
    - Add `status` column to `catalog_items` table
      - Type: text
      - Allowed values: 'Lead', 'Target', 'Blocked'
      - Default: 'Lead'
      - Not null

  2. Purpose
    - Enable deal classification and tracking at the catalog level
    - Allow users to mark assets as Lead (new opportunity), Target (actively pursuing), or Blocked (not pursuing)
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'catalog_items' AND column_name = 'status'
  ) THEN
    ALTER TABLE catalog_items ADD COLUMN status text NOT NULL DEFAULT 'Lead';
    
    ALTER TABLE catalog_items ADD CONSTRAINT catalog_items_status_check 
      CHECK (status IN ('Lead', 'Target', 'Blocked'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_catalog_items_status ON catalog_items(status);