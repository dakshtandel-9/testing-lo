-- Create blogs table
CREATE TABLE public.blogs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  reading_time TEXT DEFAULT '5 mins read',
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- Public can read all blogs
CREATE POLICY "Anyone can view blogs" 
ON public.blogs 
FOR SELECT 
USING (true);

-- Only authenticated users can insert blogs
CREATE POLICY "Authenticated users can create blogs" 
ON public.blogs 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Only authenticated users can update blogs
CREATE POLICY "Authenticated users can update blogs" 
ON public.blogs 
FOR UPDATE 
TO authenticated
USING (true);

-- Only authenticated users can delete blogs
CREATE POLICY "Authenticated users can delete blogs" 
ON public.blogs 
FOR DELETE 
TO authenticated
USING (true);

-- Create storage bucket for blog images
INSERT INTO storage.buckets (id, name, public) VALUES ('blog-images', 'blog-images', true);

-- Storage policies for blog images
CREATE POLICY "Anyone can view blog images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'blog-images');

CREATE POLICY "Authenticated users can upload blog images" 
ON storage.objects 
FOR INSERT 
TO authenticated
WITH CHECK (bucket_id = 'blog-images');

CREATE POLICY "Authenticated users can update blog images" 
ON storage.objects 
FOR UPDATE 
TO authenticated
USING (bucket_id = 'blog-images');

CREATE POLICY "Authenticated users can delete blog images" 
ON storage.objects 
FOR DELETE 
TO authenticated
USING (bucket_id = 'blog-images');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_blogs_updated_at
BEFORE UPDATE ON public.blogs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();