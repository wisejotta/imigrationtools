import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, MessageCircle, Package, Plane } from "lucide-react";
import { format, parseISO } from "date-fns";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MessageThread from "@/components/MessageThread";

interface Conversation {
  parcel_request_id: string;
  other_user_id: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  origin_airport: string;
  destination_airport: string;
  item_category: string;
}

const Messages = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [openChatId, setOpenChatId] = useState<string | null>(null);
  const [openRecipientId, setOpenRecipientId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchConversations();
    }
  }, [user]);

  const fetchConversations = async () => {
    if (!user) return;

    try {
      // Get all messages involving the user
      const { data: messages, error } = await supabase
        .from("messages")
        .select(`
          id,
          parcel_request_id,
          sender_id,
          recipient_id,
          content,
          created_at,
          is_read
        `)
        .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Group by parcel_request_id and other_user
      const conversationMap = new Map<string, Conversation>();

      for (const msg of messages || []) {
        const otherUserId = msg.sender_id === user.id ? msg.recipient_id : msg.sender_id;
        const key = `${msg.parcel_request_id}-${otherUserId}`;

        if (!conversationMap.has(key)) {
          conversationMap.set(key, {
            parcel_request_id: msg.parcel_request_id,
            other_user_id: otherUserId,
            last_message: msg.content,
            last_message_at: msg.created_at,
            unread_count: 0,
            origin_airport: "",
            destination_airport: "",
            item_category: "",
          });
        }

        const conv = conversationMap.get(key)!;
        if (!msg.is_read && msg.recipient_id === user.id) {
          conv.unread_count++;
        }
      }

      // Fetch parcel request details
      const parcelIds = [...new Set([...conversationMap.values()].map(c => c.parcel_request_id))];
      
      if (parcelIds.length > 0) {
        const { data: parcels } = await supabase
          .from("parcel_requests")
          .select("id, origin_airport, destination_airport, item_category")
          .in("id", parcelIds);

        const parcelMap = new Map(parcels?.map(p => [p.id, p]) || []);

        for (const conv of conversationMap.values()) {
          const parcel = parcelMap.get(conv.parcel_request_id);
          if (parcel) {
            conv.origin_airport = parcel.origin_airport;
            conv.destination_airport = parcel.destination_airport;
            conv.item_category = parcel.item_category;
          }
        }
      }

      setConversations([...conversationMap.values()]);
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 pt-24 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 pt-24 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Messages</h1>
            <p className="text-muted-foreground">Your conversations with travelers and senders</p>
          </div>
        </div>

        {conversations.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MessageCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No conversations yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start a conversation by messaging a traveler or parcel sender
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {conversations.map((conv) => (
              <Dialog 
                key={`${conv.parcel_request_id}-${conv.other_user_id}`}
                open={openChatId === conv.parcel_request_id && openRecipientId === conv.other_user_id}
                onOpenChange={(open) => {
                  if (open) {
                    setOpenChatId(conv.parcel_request_id);
                    setOpenRecipientId(conv.other_user_id);
                  } else {
                    setOpenChatId(null);
                    setOpenRecipientId(null);
                    fetchConversations(); // Refresh to update unread counts
                  }
                }}
              >
                <DialogTrigger asChild>
                  <Card className="cursor-pointer hover:border-primary/50 transition-colors">
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                            <Package className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <Plane className="w-4 h-4 text-primary" />
                              <span className="font-medium">
                                {conv.origin_airport} → {conv.destination_airport}
                              </span>
                              {conv.unread_count > 0 && (
                                <Badge variant="default" className="text-xs">
                                  {conv.unread_count} new
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground truncate max-w-[300px]">
                              {conv.last_message}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {format(parseISO(conv.last_message_at), "MMM d, HH:mm")}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md p-0">
                  <MessageThread
                    parcelRequestId={conv.parcel_request_id}
                    recipientId={conv.other_user_id}
                    recipientName="User"
                  />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Messages;
