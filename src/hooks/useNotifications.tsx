import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { MessageCircle, Package } from "lucide-react";

export const useNotifications = () => {
  const { user } = useAuth();
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    if (!user) return;

    // Subscribe to new messages
    const channel = supabase
      .channel('user-notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `recipient_id=eq.${user.id}`,
        },
        (payload) => {
          const newMessage = payload.new as { content: string; sender_id: string };
          toast("New Message", {
            description: newMessage.content.substring(0, 50) + (newMessage.content.length > 50 ? "..." : ""),
            icon: <MessageCircle className="w-4 h-4" />,
            action: {
              label: "View",
              onClick: () => window.location.href = "/messages",
            },
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'parcel_requests',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const updated = payload.new as { status: string; traveler_capacity_id: string | null };
          const old = payload.old as { status: string; traveler_capacity_id: string | null };
          
          // Notify when status changes to matched
          if (updated.status === 'matched' && old.status !== 'matched') {
            toast.success("Parcel Request Matched!", {
              description: "A traveler has been matched with your parcel request.",
              icon: <Package className="w-4 h-4" />,
              action: {
                label: "View",
                onClick: () => window.location.href = "/dashboard",
              },
            });
          }
          
          // Notify when traveler_capacity_id is set (matched with a traveler)
          if (updated.traveler_capacity_id && !old.traveler_capacity_id) {
            toast.success("Traveler Found!", {
              description: "Your parcel request has been matched with a traveler.",
              icon: <Package className="w-4 h-4" />,
              action: {
                label: "View",
                onClick: () => window.location.href = "/my-parcel-requests",
              },
            });
          }
        }
      )
      .subscribe();

    channelRef.current = channel;

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [user]);
};
