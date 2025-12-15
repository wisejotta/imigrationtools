-- Create messages table for communication between parcel senders and travelers
CREATE TABLE public.messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parcel_request_id UUID NOT NULL REFERENCES public.parcel_requests(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL,
  recipient_id UUID NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Users can view messages where they are sender or recipient
CREATE POLICY "Users can view their own messages"
ON public.messages
FOR SELECT
USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- Users can send messages to parcel requests they own or are matched to
CREATE POLICY "Users can send messages for their parcel requests"
ON public.messages
FOR INSERT
WITH CHECK (
  auth.uid() = sender_id AND
  (
    -- User owns the parcel request
    EXISTS (SELECT 1 FROM public.parcel_requests WHERE id = parcel_request_id AND user_id = auth.uid())
    OR
    -- User is a traveler matched to this parcel request
    EXISTS (
      SELECT 1 FROM public.parcel_requests pr
      JOIN public.traveler_capacity tc ON pr.traveler_capacity_id = tc.id
      WHERE pr.id = parcel_request_id AND tc.user_id = auth.uid()
    )
    OR
    -- User has capacity matching the parcel route (for initial contact)
    EXISTS (
      SELECT 1 FROM public.parcel_requests pr
      JOIN public.traveler_capacity tc ON tc.departure_airport = pr.origin_airport 
        AND tc.arrival_airport = pr.destination_airport
        AND tc.is_active = true
      WHERE pr.id = parcel_request_id AND tc.user_id = auth.uid()
    )
  )
);

-- Users can update messages they received (to mark as read)
CREATE POLICY "Users can update messages they received"
ON public.messages
FOR UPDATE
USING (auth.uid() = recipient_id);

-- Admins can view all messages
CREATE POLICY "Admins can view all messages"
ON public.messages
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Enable realtime for messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;

-- Hide detailed parcel addresses from pending requests (update existing policy)
DROP POLICY IF EXISTS "Users can view all pending parcel requests" ON public.parcel_requests;

CREATE POLICY "Users can view pending parcel requests with limited data"
ON public.parcel_requests
FOR SELECT
USING (
  -- User owns the request - can see everything
  auth.uid() = user_id
  OR
  -- User is matched traveler - can see everything
  auth.uid() IN (
    SELECT tc.user_id FROM traveler_capacity tc WHERE tc.id = parcel_requests.traveler_capacity_id
  )
  OR
  -- Admin can see everything
  has_role(auth.uid(), 'admin'::app_role)
  OR
  -- Pending requests visible to all authenticated users (addresses handled in app layer)
  status = 'pending'::parcel_request_status
);