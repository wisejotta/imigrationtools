-- Create verification status enum
CREATE TYPE public.verification_status AS ENUM ('pending', 'verified', 'rejected');

-- Create capacity type enum  
CREATE TYPE public.capacity_type AS ENUM ('two_suitcases', 'one_suitcase', 'parcels_only');

-- Create parcel request status enum
CREATE TYPE public.parcel_request_status AS ENUM ('pending', 'matched', 'in_transit', 'delivered', 'cancelled');

-- Create storage bucket for verification documents
INSERT INTO storage.buckets (id, name, public) VALUES ('verification-documents', 'verification-documents', false);

-- Create storage policies for verification documents
CREATE POLICY "Users can upload their own verification docs"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'verification-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own verification docs"
ON storage.objects FOR SELECT
USING (bucket_id = 'verification-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Admins can view all verification docs"
ON storage.objects FOR SELECT
USING (bucket_id = 'verification-documents' AND public.has_role(auth.uid(), 'admin'));

-- Add verification fields to profiles table
ALTER TABLE public.profiles 
ADD COLUMN phone TEXT,
ADD COLUMN id_document_url TEXT,
ADD COLUMN passport_url TEXT,
ADD COLUMN verification_status verification_status DEFAULT 'pending',
ADD COLUMN verified_at TIMESTAMPTZ;

-- Create traveler_capacity table
CREATE TABLE public.traveler_capacity (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  departure_airport TEXT NOT NULL,
  arrival_airport TEXT NOT NULL,
  transit_airports TEXT[],
  departure_date DATE NOT NULL,
  airline TEXT NOT NULL,
  flight_number TEXT,
  capacity_type capacity_type NOT NULL,
  price_per_kg DECIMAL(10,2),
  max_weight_kg DECIMAL(5,2),
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on traveler_capacity
ALTER TABLE public.traveler_capacity ENABLE ROW LEVEL SECURITY;

-- RLS policies for traveler_capacity
CREATE POLICY "Users can view all active capacities"
ON public.traveler_capacity FOR SELECT
USING (is_active = true OR auth.uid() = user_id);

CREATE POLICY "Users can insert their own capacity"
ON public.traveler_capacity FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own capacity"
ON public.traveler_capacity FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own capacity"
ON public.traveler_capacity FOR DELETE
USING (auth.uid() = user_id);

-- Create parcel_requests table
CREATE TABLE public.parcel_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  traveler_capacity_id UUID REFERENCES public.traveler_capacity(id) ON DELETE SET NULL,
  origin_airport TEXT NOT NULL,
  destination_airport TEXT NOT NULL,
  desired_date DATE NOT NULL,
  item_description TEXT NOT NULL,
  item_category TEXT NOT NULL,
  weight_kg DECIMAL(5,2) NOT NULL,
  dimensions TEXT,
  pickup_location TEXT NOT NULL, -- 'home' or 'airport'
  delivery_location TEXT NOT NULL, -- 'home' or 'airport'
  pickup_address TEXT,
  delivery_address TEXT,
  offered_price DECIMAL(10,2),
  status parcel_request_status DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on parcel_requests
ALTER TABLE public.parcel_requests ENABLE ROW LEVEL SECURITY;

-- RLS policies for parcel_requests
CREATE POLICY "Users can view all pending parcel requests"
ON public.parcel_requests FOR SELECT
USING (status = 'pending' OR auth.uid() = user_id OR 
  auth.uid() IN (SELECT user_id FROM public.traveler_capacity WHERE id = traveler_capacity_id));

CREATE POLICY "Users can insert their own parcel requests"
ON public.parcel_requests FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own parcel requests"
ON public.parcel_requests FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Travelers can update matched parcel requests"
ON public.parcel_requests FOR UPDATE
USING (auth.uid() IN (SELECT user_id FROM public.traveler_capacity WHERE id = traveler_capacity_id));

-- Create triggers for updated_at
CREATE TRIGGER update_traveler_capacity_updated_at
BEFORE UPDATE ON public.traveler_capacity
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_parcel_requests_updated_at
BEFORE UPDATE ON public.parcel_requests
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Admin policies
CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all profiles"
ON public.profiles FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can view all traveler capacities"
ON public.traveler_capacity FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can view all parcel requests"
ON public.parcel_requests FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));