-- Add payment_link column to parcel_payments for manual payment workflow
ALTER TABLE public.parcel_payments ADD COLUMN IF NOT EXISTS payment_link text;

-- Update status to use text-based workflow matching booking_requests pattern
-- Existing status column is already text type with 'pending' default