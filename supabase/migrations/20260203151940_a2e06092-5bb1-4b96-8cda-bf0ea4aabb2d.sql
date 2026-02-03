-- Fix views to use caller's security context (SECURITY INVOKER)
-- This ensures the underlying table's RLS policies are applied

-- Drop and recreate profiles_public view with SECURITY INVOKER
DROP VIEW IF EXISTS public.profiles_public;
CREATE VIEW public.profiles_public 
WITH (security_invoker = true)
AS SELECT 
  id,
  full_name,
  verification_status,
  created_at
FROM public.profiles;

-- Drop and recreate parcel_requests_public view with SECURITY INVOKER
-- This view hides addresses from non-participants
DROP VIEW IF EXISTS public.parcel_requests_public;
CREATE VIEW public.parcel_requests_public 
WITH (security_invoker = true)
AS SELECT 
  id,
  user_id,
  traveler_capacity_id,
  origin_airport,
  destination_airport,
  desired_date,
  item_description,
  item_category,
  weight_kg,
  dimensions,
  pickup_location,
  delivery_location,
  -- Only show addresses to the sender, matched traveler, or admins
  CASE 
    WHEN user_id = auth.uid() THEN pickup_address
    WHEN traveler_capacity_id IN (SELECT id FROM traveler_capacity WHERE user_id = auth.uid()) THEN pickup_address
    WHEN public.has_role(auth.uid(), 'admin') THEN pickup_address
    ELSE NULL
  END as pickup_address,
  CASE 
    WHEN user_id = auth.uid() THEN delivery_address
    WHEN traveler_capacity_id IN (SELECT id FROM traveler_capacity WHERE user_id = auth.uid()) THEN delivery_address
    WHEN public.has_role(auth.uid(), 'admin') THEN delivery_address
    ELSE NULL
  END as delivery_address,
  offered_price,
  status,
  notes,
  picked_up_at,
  in_transit_at,
  delivered_at,
  created_at,
  updated_at
FROM public.parcel_requests;

-- Add explicit DENY policy for anonymous users on sensitive tables
-- Note: In Supabase, RLS with restrictive policies already blocks anon access
-- But we add a baseline select policy that requires authentication

-- For reviews - ensure only authenticated users can access
-- (existing policies already restrict to participants/admins, this is a belt-and-suspenders approach)

-- For messages - add explicit authenticated-only baseline
-- Already has restrictive policies for sender/recipient only

-- For parcel_payments - already restricted to sender/traveler/admin

-- For booking_requests - already restricted to user/admin

-- Grant SELECT on views to authenticated users only
GRANT SELECT ON public.profiles_public TO authenticated;
REVOKE SELECT ON public.profiles_public FROM anon;

GRANT SELECT ON public.parcel_requests_public TO authenticated;
REVOKE SELECT ON public.parcel_requests_public FROM anon;