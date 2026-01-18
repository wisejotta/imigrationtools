-- Fix 1: Create a public view for parcel requests that hides sensitive addresses from non-participants
-- This view will be used by travelers browsing pending requests

CREATE OR REPLACE VIEW public.parcel_requests_public
WITH (security_invoker = on) AS
SELECT 
  id,
  user_id,
  origin_airport,
  destination_airport,
  desired_date,
  item_description,
  item_category,
  weight_kg,
  dimensions,
  pickup_location,
  delivery_location,
  -- Hide actual addresses - show only location type
  CASE 
    WHEN auth.uid() = user_id THEN pickup_address
    WHEN traveler_capacity_id IS NOT NULL AND auth.uid() IN (
      SELECT tc.user_id FROM traveler_capacity tc WHERE tc.id = traveler_capacity_id
    ) THEN pickup_address
    WHEN has_role(auth.uid(), 'admin') THEN pickup_address
    ELSE NULL
  END as pickup_address,
  CASE 
    WHEN auth.uid() = user_id THEN delivery_address
    WHEN traveler_capacity_id IS NOT NULL AND auth.uid() IN (
      SELECT tc.user_id FROM traveler_capacity tc WHERE tc.id = traveler_capacity_id
    ) THEN delivery_address
    WHEN has_role(auth.uid(), 'admin') THEN delivery_address
    ELSE NULL
  END as delivery_address,
  offered_price,
  notes,
  status,
  traveler_capacity_id,
  picked_up_at,
  in_transit_at,
  delivered_at,
  created_at,
  updated_at
FROM public.parcel_requests;

-- Fix 2: Drop the old permissive SELECT policy that exposes all pending requests
DROP POLICY IF EXISTS "Users can view pending parcel requests with limited data" ON public.parcel_requests;

-- Create a more restrictive SELECT policy - users can only see:
-- 1. Their own requests
-- 2. Requests they're matched with as traveler
-- 3. Admins can see all
CREATE POLICY "Users can view own or matched parcel requests"
ON public.parcel_requests FOR SELECT
USING (
  auth.uid() = user_id 
  OR auth.uid() IN (
    SELECT tc.user_id FROM traveler_capacity tc WHERE tc.id = parcel_requests.traveler_capacity_id
  )
  OR has_role(auth.uid(), 'admin')
);

-- Create a separate policy for travelers to view pending requests (limited data via view)
-- They need to query the view, not the table directly
CREATE POLICY "Travelers can view pending requests for matching"
ON public.parcel_requests FOR SELECT
USING (
  status = 'pending' AND
  EXISTS (
    SELECT 1 FROM traveler_capacity tc 
    WHERE tc.user_id = auth.uid() 
    AND tc.is_active = true
    AND tc.departure_airport = parcel_requests.origin_airport
    AND tc.arrival_airport = parcel_requests.destination_airport
  )
);

-- Fix 3: Tighten messaging policy - only allow messaging after actual matching
DROP POLICY IF EXISTS "Users can send messages for their parcel requests" ON public.messages;

-- New INSERT policy: Only allow messaging between matched sender and traveler
CREATE POLICY "Users can send messages for matched parcel requests"
ON public.messages FOR INSERT
WITH CHECK (
  auth.uid() = sender_id 
  AND (
    -- Sender of the parcel request can message matched traveler
    EXISTS (
      SELECT 1 FROM parcel_requests pr
      JOIN traveler_capacity tc ON pr.traveler_capacity_id = tc.id
      WHERE pr.id = messages.parcel_request_id 
      AND pr.user_id = auth.uid()
      AND pr.traveler_capacity_id IS NOT NULL
    )
    OR
    -- Matched traveler can message the sender
    EXISTS (
      SELECT 1 FROM parcel_requests pr
      JOIN traveler_capacity tc ON pr.traveler_capacity_id = tc.id
      WHERE pr.id = messages.parcel_request_id 
      AND tc.user_id = auth.uid()
      AND pr.traveler_capacity_id IS NOT NULL
    )
  )
);

-- Fix 4: Create a public profiles view that only exposes safe fields
-- Users need to see traveler names but not emails/phone/documents
CREATE OR REPLACE VIEW public.profiles_public
WITH (security_invoker = on) AS
SELECT 
  id,
  full_name,
  verification_status,
  created_at
  -- Excludes: email, phone, id_document_url, passport_url
FROM public.profiles;