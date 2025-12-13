import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Eye, Loader2, User, FileText, IdCard } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  id_document_url: string | null;
  passport_url: string | null;
  verification_status: "pending" | "verified" | "rejected" | null;
  created_at: string;
}

const AdminVerification = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [documentUrl, setDocumentUrl] = useState<string | null>(null);
  const [documentType, setDocumentType] = useState<"id" | "passport" | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProfiles(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateVerificationStatus = async (
    profileId: string,
    status: "verified" | "rejected"
  ) => {
    setUpdating(profileId);
    try {
      const profile = profiles.find(p => p.id === profileId);
      if (!profile) throw new Error("Profile not found");

      const updateData: { 
        verification_status: "pending" | "verified" | "rejected"; 
        verified_at?: string | null 
      } = {
        verification_status: status,
      };

      if (status === "verified") {
        updateData.verified_at = new Date().toISOString();
      } else {
        updateData.verified_at = null;
      }

      const { error } = await supabase
        .from("profiles")
        .update(updateData)
        .eq("id", profileId);

      if (error) throw error;

      // Send email notification
      try {
        await supabase.functions.invoke("send-verification-status", {
          body: {
            email: profile.email,
            userName: profile.full_name || "User",
            status,
          },
        });
        console.log("Verification email sent successfully");
      } catch (emailError) {
        console.error("Failed to send verification email:", emailError);
        // Don't fail the whole operation if email fails
      }

      toast({
        title: "Success",
        description: `User ${status === "verified" ? "verified" : "rejected"} successfully`,
      });

      fetchProfiles();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUpdating(null);
    }
  };

  const viewDocument = async (profile: UserProfile, type: "id" | "passport") => {
    const url = type === "id" ? profile.id_document_url : profile.passport_url;
    if (!url) return;

    try {
      const { data, error } = await supabase.storage
        .from("verification-documents")
        .createSignedUrl(url, 300);

      if (error) throw error;

      setSelectedProfile(profile);
      setDocumentUrl(data.signedUrl);
      setDocumentType(type);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load document",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Verified</Badge>;
      case "rejected":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-24 pb-12 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-3xl font-bold mb-8">User Verification</h1>

        {profiles.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <User className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No users found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {profiles.map((profile) => (
              <Card key={profile.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="w-5 h-5" />
                      {profile.full_name || "No name provided"}
                    </CardTitle>
                    {getStatusBadge(profile.verification_status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{profile.phone || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">ID Document</p>
                      {profile.id_document_url ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-1"
                          onClick={() => viewDocument(profile, "id")}
                        >
                          <IdCard className="w-4 h-4 mr-2" />
                          View ID
                        </Button>
                      ) : (
                        <p className="text-muted-foreground text-sm">Not uploaded</p>
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Passport</p>
                      {profile.passport_url ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-1"
                          onClick={() => viewDocument(profile, "passport")}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          View Passport
                        </Button>
                      ) : (
                        <p className="text-muted-foreground text-sm">Not uploaded</p>
                      )}
                    </div>
                  </div>

                  {profile.verification_status !== "verified" && (
                    <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                      <Button
                        size="sm"
                        onClick={() => updateVerificationStatus(profile.id, "verified")}
                        disabled={updating === profile.id || (!profile.id_document_url && !profile.passport_url)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {updating === profile.id ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                          <CheckCircle className="w-4 h-4 mr-2" />
                        )}
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => updateVerificationStatus(profile.id, "rejected")}
                        disabled={updating === profile.id}
                      >
                        {updating === profile.id ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                          <XCircle className="w-4 h-4 mr-2" />
                        )}
                        Reject
                      </Button>
                    </div>
                  )}

                  {profile.verification_status === "verified" && (
                    <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateVerificationStatus(profile.id, "rejected")}
                        disabled={updating === profile.id}
                      >
                        {updating === profile.id ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                          <XCircle className="w-4 h-4 mr-2" />
                        )}
                        Revoke Verification
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Document Viewer Dialog */}
      <Dialog open={!!documentUrl} onOpenChange={() => {
        setDocumentUrl(null);
        setSelectedProfile(null);
        setDocumentType(null);
      }}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {selectedProfile?.full_name || selectedProfile?.email} - {documentType === "id" ? "ID Document" : "Passport"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {documentUrl && (
              <img
                src={documentUrl}
                alt={documentType === "id" ? "ID Document" : "Passport"}
                className="w-full h-auto rounded-lg max-h-[70vh] object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVerification;
