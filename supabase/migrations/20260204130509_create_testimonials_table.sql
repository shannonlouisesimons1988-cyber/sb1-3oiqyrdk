/*
  # Create testimonials table

  1. New Tables
    - `testimonials`
      - `id` (uuid, primary key) - Unique identifier for each testimonial
      - `patient_name` (text) - Name of the patient leaving review
      - `rating` (integer) - Star rating from 1-5
      - `review_text` (text) - The testimonial content
      - `treatment_type` (text, optional) - Type of treatment received
      - `review_date` (date) - Date of the review
      - `is_featured` (boolean) - Whether to feature on homepage
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `testimonials` table
    - Add policy for public read access (testimonials are public)
    - Add policy for authenticated admin users to manage testimonials
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text text NOT NULL,
  treatment_type text,
  review_date date NOT NULL DEFAULT CURRENT_DATE,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read testimonials (they are public reviews)
CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO public
  USING (true);

-- Only authenticated users can insert testimonials (for admin use)
CREATE POLICY "Authenticated users can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only authenticated users can update testimonials
CREATE POLICY "Authenticated users can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Only authenticated users can delete testimonials
CREATE POLICY "Authenticated users can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample testimonials based on typical psychiatric practice reviews
INSERT INTO testimonials (patient_name, rating, review_text, treatment_type, review_date, is_featured) VALUES
  ('Sarah M.', 5, 'After struggling with treatment-resistant depression for years, the TMS therapy at BrainSave has been life-changing. The staff is compassionate, professional, and truly cares about patient outcomes. I finally feel like myself again.', 'TMS Therapy', '2024-01-15', true),
  ('Michael T.', 5, 'The ketamine therapy program here gave me hope when nothing else worked. Dr. Johnson and the team are incredibly knowledgeable and made me feel safe throughout the entire process. I can''t recommend them enough.', 'Ketamine Therapy', '2024-02-20', true),
  ('Jennifer L.', 5, 'I was skeptical about MDMA-assisted therapy at first, but the results speak for themselves. My PTSD symptoms have improved dramatically. The clinical team is top-notch and created a supportive, healing environment.', 'MDMA Therapy', '2023-12-10', true),
  ('David R.', 5, 'Excellent facility with state-of-the-art treatment options. The staff took time to explain every step of my TMS treatment and answered all my questions. Five stars across the board.', 'TMS Therapy', '2024-03-05', false),
  ('Amanda K.', 5, 'After years of chronic pain affecting my mental health, the integrated approach at BrainSave addressed both issues. I''m grateful for their innovative treatments and caring staff.', 'Ketamine Therapy', '2024-01-28', false),
  ('Robert P.', 5, 'Professional, compassionate, and effective. The team here understands the complexities of mental health treatment. My experience with their anxiety treatment program exceeded expectations.', 'TMS Therapy', '2023-11-12', false),
  ('Lisa H.', 5, 'BrainSave offered me treatment options I didn''t know existed. The ketamine therapy has been transformative for my depression. Thank you to the entire team for giving me my life back.', 'Ketamine Therapy', '2024-02-14', true),
  ('James W.', 5, 'Clean facility, friendly staff, and most importantly - treatments that actually work. I tried traditional therapy for years with limited success. TMS was the breakthrough I needed.', 'TMS Therapy', '2024-03-18', false),
  ('Patricia G.', 5, 'The care I received here was outstanding. Every team member is knowledgeable, empathetic, and dedicated to patient wellness. My tinnitus has significantly improved after TMS treatment.', 'TMS Therapy', '2023-12-22', false),
  ('Christopher B.', 5, 'Innovative treatments delivered by caring professionals. The MDMA therapy program is administered with the utmost care and professionalism. I finally found relief from my PTSD.', 'MDMA Therapy', '2024-01-30', false);