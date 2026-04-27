-- Create an ENUM for academic levels
CREATE TYPE academic_level AS ENUM ('School', 'College', 'Engineering');

-- Create an ENUM for project domains
CREATE TYPE project_domain AS ENUM ('Web', 'Robotics', 'Python', 'AI/ML', 'HCI');

-- Create the inquiries table
CREATE TABLE inquiries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    academic_level academic_level NOT NULL,
    domain project_domain NOT NULL,
    requirements TEXT NOT NULL,
    deadline DATE NOT NULL,
    file_url TEXT, -- Optional, if files are uploaded to Supabase storage and linked
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set up Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (so public users can submit forms)
CREATE POLICY "Allow anonymous inserts" ON inquiries
    FOR INSERT 
    WITH CHECK (true);

-- Deny read/update/delete for anonymous users (only admins can view)
CREATE POLICY "Deny anonymous select" ON inquiries
    FOR SELECT 
    USING (false);
