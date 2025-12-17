-- Add timestamp columns to parcel_requests for status workflow
ALTER TABLE public.parcel_requests 
ADD COLUMN IF NOT EXISTS picked_up_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS in_transit_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS delivered_at TIMESTAMP WITH TIME ZONE;

-- Create reviews table
CREATE TABLE public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parcel_request_id UUID NOT NULL REFERENCES public.parcel_requests(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL,
  reviewed_user_id UUID NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(parcel_request_id, reviewer_id)
);

-- Enable RLS on reviews
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- RLS policies for reviews
CREATE POLICY "Users can view reviews for their transactions"
ON public.reviews
FOR SELECT
USING (
  reviewer_id = auth.uid() OR 
  reviewed_user_id = auth.uid() OR
  has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Users can create reviews for completed parcels they sent"
ON public.reviews
FOR INSERT
WITH CHECK (
  auth.uid() = reviewer_id AND
  EXISTS (
    SELECT 1 FROM public.parcel_requests pr
    WHERE pr.id = parcel_request_id
    AND pr.user_id = auth.uid()
    AND pr.status = 'delivered'
  )
);

-- Admins can view all reviews
CREATE POLICY "Admins can view all reviews"
ON public.reviews
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create parcel_payments table for tracking payments
CREATE TABLE public.parcel_payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parcel_request_id UUID NOT NULL REFERENCES public.parcel_requests(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL,
  traveler_id UUID NOT NULL,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'usd',
  stripe_payment_intent_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'released', 'refunded')),
  paid_at TIMESTAMP WITH TIME ZONE,
  released_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on parcel_payments
ALTER TABLE public.parcel_payments ENABLE ROW LEVEL SECURITY;

-- RLS policies for parcel_payments
CREATE POLICY "Users can view their own payments"
ON public.parcel_payments
FOR SELECT
USING (sender_id = auth.uid() OR traveler_id = auth.uid());

CREATE POLICY "Users can create payments as senders"
ON public.parcel_payments
FOR INSERT
WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Admins can view all payments"
ON public.parcel_payments
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update payments"
ON public.parcel_payments
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add trigger for updated_at on parcel_payments
CREATE TRIGGER update_parcel_payments_updated_at
BEFORE UPDATE ON public.parcel_payments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();