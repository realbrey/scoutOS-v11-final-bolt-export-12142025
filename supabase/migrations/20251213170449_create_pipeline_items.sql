/*
  # Create Pipeline Items Table

  1. New Tables
    - `pipeline_items`
      - `id` (uuid, primary key)
      - `catalog_item_id` (integer, reference to catalog item)
      - `stage` (text, one of: 'lead', 'negotiation', 'diligence', 'closed')
      - `position` (integer, for ordering within columns)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS on `pipeline_items` table
    - Add policy for authenticated users to read all pipeline items
    - Add policy for authenticated users to insert pipeline items
    - Add policy for authenticated users to update pipeline items
    - Add policy for authenticated users to delete pipeline items
*/

CREATE TABLE IF NOT EXISTS pipeline_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  catalog_item_id integer NOT NULL,
  stage text NOT NULL CHECK (stage IN ('lead', 'negotiation', 'diligence', 'closed')),
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE pipeline_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view all pipeline items"
  ON pipeline_items
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert pipeline items"
  ON pipeline_items
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update pipeline items"
  ON pipeline_items
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete pipeline items"
  ON pipeline_items
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_pipeline_items_stage ON pipeline_items(stage);
CREATE INDEX IF NOT EXISTS idx_pipeline_items_catalog_item_id ON pipeline_items(catalog_item_id);