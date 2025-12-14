/*
  # Create Catalog Items Table

  1. New Tables
    - `catalog_items`
      - `id` (integer, primary key, auto-increment)
      - `title` (text, song title)
      - `artist` (text, artist name)
      - `valuation` (numeric, estimated value)
      - `streams` (bigint, total streams)
      - `image_url` (text, album art URL)
      - `label` (text, record label)
      - `release_year` (integer, year released)
      - `genres` (text array, musical genres)
      - `producers` (jsonb, array of producer objects with name and confidence)
      - `co_writers` (jsonb, array of co-writer objects with name and confidence)
      - `risk_flags` (jsonb, array of risk flag objects)
      - `opportunities` (jsonb, array of opportunity objects)
      - `spotify_id` (text, optional Spotify track ID)
      - `isrc` (text, optional ISRC code)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS on `catalog_items` table
    - Add policy for authenticated users to read all catalog items
    - Add policy for authenticated users to insert catalog items
    - Add policy for authenticated users to update catalog items
    - Add policy for authenticated users to delete catalog items
    
  3. Indexes
    - Index on title for search
    - Index on artist for search
    - Index on spotify_id for lookup
*/

CREATE TABLE IF NOT EXISTS catalog_items (
  id SERIAL PRIMARY KEY,
  title text NOT NULL,
  artist text NOT NULL,
  valuation numeric NOT NULL DEFAULT 0,
  streams bigint DEFAULT 0,
  image_url text,
  label text,
  release_year integer,
  genres text[] DEFAULT '{}',
  producers jsonb DEFAULT '[]',
  co_writers jsonb DEFAULT '[]',
  risk_flags jsonb DEFAULT '[]',
  opportunities jsonb DEFAULT '[]',
  spotify_id text,
  isrc text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE catalog_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view all catalog items"
  ON catalog_items
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert catalog items"
  ON catalog_items
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update catalog items"
  ON catalog_items
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete catalog items"
  ON catalog_items
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_catalog_items_title ON catalog_items(title);
CREATE INDEX IF NOT EXISTS idx_catalog_items_artist ON catalog_items(artist);
CREATE INDEX IF NOT EXISTS idx_catalog_items_spotify_id ON catalog_items(spotify_id);
CREATE INDEX IF NOT EXISTS idx_catalog_items_created_at ON catalog_items(created_at DESC);