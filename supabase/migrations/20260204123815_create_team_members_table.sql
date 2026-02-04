/*
  # Create team_members table

  1. New Tables
    - `team_members`
      - `id` (uuid, primary key) - Unique identifier for each team member
      - `name` (text) - Full name of the team member
      - `role` (text) - Role category: 'doctor', 'rn', 'en', or 'admin'
      - `bio` (text, nullable) - Biography or description of the team member
      - `photo_url` (text, nullable) - URL to the team member's photo
      - `order_index` (integer) - Used for ordering team members within their role category
      - `created_at` (timestamptz) - Timestamp when the record was created
      - `updated_at` (timestamptz) - Timestamp when the record was last updated
  
  2. Security
    - Enable RLS on `team_members` table
    - Add policy for public read access (team information is publicly viewable)
    - Add policy for authenticated users to manage team members
*/

CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  role text NOT NULL CHECK (role IN ('doctor', 'rn', 'en', 'admin')),
  bio text DEFAULT '',
  photo_url text DEFAULT '',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read team member information (public information)
CREATE POLICY "Anyone can view team members"
  ON team_members
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to insert team members
CREATE POLICY "Authenticated users can insert team members"
  ON team_members
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow authenticated users to update team members
CREATE POLICY "Authenticated users can update team members"
  ON team_members
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow authenticated users to delete team members
CREATE POLICY "Authenticated users can delete team members"
  ON team_members
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert Dr. Stuart Saker as the default doctor
INSERT INTO team_members (name, role, bio, order_index)
VALUES ('Dr. Stuart Saker', 'doctor', 'Chief Psychiatrist and Founder of Brain Save', 1)
ON CONFLICT DO NOTHING;