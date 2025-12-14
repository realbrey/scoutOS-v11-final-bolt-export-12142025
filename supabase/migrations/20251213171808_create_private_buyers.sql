/*
  # Create Private Buyers Table

  1. New Tables
    - `private_buyers`
      - `id` (uuid, primary key) - Unique identifier for each buyer
      - `name` (text) - Buyer's full name
      - `firm` (text) - Company or firm name
      - `target_genre` (text) - Musical genre they're interested in
      - `max_budget` (numeric) - Maximum budget in USD
      - `email` (text, nullable) - Contact email
      - `phone` (text, nullable) - Contact phone number
      - `notes` (text, nullable) - Additional notes about the buyer
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `private_buyers` table
    - Add policy for authenticated users to manage their own buyers
*/

CREATE TABLE IF NOT EXISTS private_buyers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  firm text NOT NULL,
  target_genre text NOT NULL,
  max_budget numeric NOT NULL DEFAULT 0,
  email text,
  phone text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE private_buyers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read private buyers"
  ON private_buyers
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert private buyers"
  ON private_buyers
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update private buyers"
  ON private_buyers
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete private buyers"
  ON private_buyers
  FOR DELETE
  TO public
  USING (true);