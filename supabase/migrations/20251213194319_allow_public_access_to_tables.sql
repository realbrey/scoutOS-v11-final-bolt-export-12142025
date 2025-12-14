/*
  # Allow Public Access to Tables

  1. Changes
    - Update RLS policies on `catalog_items` to allow public access (anon role)
    - Update RLS policies on `pipeline_items` to allow public access (anon role)
    - Update RLS policies on `private_buyers` to allow public access (anon role)
  
  2. Security Note
    - This allows anonymous users to read/write data
    - In production, you should implement authentication and restrict access appropriately
    - Current setup is for development/demo purposes
*/

-- Drop existing policies for catalog_items
DROP POLICY IF EXISTS "Authenticated users can view all catalog items" ON catalog_items;
DROP POLICY IF EXISTS "Authenticated users can insert catalog items" ON catalog_items;
DROP POLICY IF EXISTS "Authenticated users can update catalog items" ON catalog_items;
DROP POLICY IF EXISTS "Authenticated users can delete catalog items" ON catalog_items;

-- Create new public policies for catalog_items
CREATE POLICY "Public users can view all catalog items"
  ON catalog_items
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public users can insert catalog items"
  ON catalog_items
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public users can update catalog items"
  ON catalog_items
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public users can delete catalog items"
  ON catalog_items
  FOR DELETE
  TO anon, authenticated
  USING (true);

-- Drop existing policies for pipeline_items
DROP POLICY IF EXISTS "Authenticated users can view all pipeline items" ON pipeline_items;
DROP POLICY IF EXISTS "Authenticated users can insert pipeline items" ON pipeline_items;
DROP POLICY IF EXISTS "Authenticated users can update pipeline items" ON pipeline_items;
DROP POLICY IF EXISTS "Authenticated users can delete pipeline items" ON pipeline_items;

-- Create new public policies for pipeline_items
CREATE POLICY "Public users can view all pipeline items"
  ON pipeline_items
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public users can insert pipeline items"
  ON pipeline_items
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public users can update pipeline items"
  ON pipeline_items
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public users can delete pipeline items"
  ON pipeline_items
  FOR DELETE
  TO anon, authenticated
  USING (true);

-- Drop existing policies for private_buyers
DROP POLICY IF EXISTS "Authenticated users can view all private buyers" ON private_buyers;
DROP POLICY IF EXISTS "Authenticated users can insert private buyers" ON private_buyers;
DROP POLICY IF EXISTS "Authenticated users can update private buyers" ON private_buyers;
DROP POLICY IF EXISTS "Authenticated users can delete private buyers" ON private_buyers;

-- Create new public policies for private_buyers
CREATE POLICY "Public users can view all private buyers"
  ON private_buyers
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public users can insert private buyers"
  ON private_buyers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public users can update private buyers"
  ON private_buyers
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public users can delete private buyers"
  ON private_buyers
  FOR DELETE
  TO anon, authenticated
  USING (true);