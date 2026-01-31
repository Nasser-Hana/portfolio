/*
  # Create contacts table for portfolio contact form

  1. New Tables
    - `contacts`
      - `id` (uuid, primary key) - Unique identifier for each contact message
      - `name` (text) - Name of the person contacting
      - `email` (text) - Email address of the person
      - `message` (text) - The message content
      - `created_at` (timestamptz) - Timestamp when message was received
  
  2. Security
    - Enable RLS on `contacts` table
    - Add policy for inserting new contact messages (public access for form submission)
    - Only authenticated admin users could read contacts (but since we don't have admin auth yet, we'll keep it simple)
*/

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contacts
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "No one can read contacts by default"
  ON contacts
  FOR SELECT
  TO anon
  USING (false);