import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock,
  Loader2 
} from "lucide-react";
import { format } from "date-fns";

interface ParcelStatusWorkflowProps {
  parcelId: string;
  currentStatus: string | null;
  pickedUpAt: string | null;
  inTransitAt: string | null;
  deliveredAt: string | null;
  isTraveler: boolean;
  onStatusUpdate?: () => void;
}

const statusSteps = [
  { key: 'pending', label: 'Pending', icon: Clock },
  { key: 'matched', label: 'Matched', icon: Package },
  { key: 'in_transit', label: 'In Transit', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
];

const ParcelStatusWorkflow = ({
  parcelId,
  currentStatus,
  pickedUpAt,
  inTransitAt,
  deliveredAt,
  isTraveler,
  onStatusUpdate,
}: ParcelStatusWorkflowProps) => {
  const [loading, setLoading] = useState(false);

  const getCurrentStepIndex = () => {
    const index = statusSteps.findIndex(s => s.key === currentStatus);
    return index >= 0 ? index : 0;
  };

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    try {
      const updates: Record<string, any> = { status: newStatus };
      
      if (newStatus === 'in_transit') {
        updates.picked_up_at = new Date().toISOString();
        updates.in_transit_at = new Date().toISOString();
      } else if (newStatus === 'delivered') {
        updates.delivered_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from("parcel_requests")
        .update(updates)
        .eq("id", parcelId);

      if (error) throw error;

      toast.success(`Status updated to ${newStatus.replace('_', ' ')}`);
      onStatusUpdate?.();
    } catch (error: any) {
      console.error("Error updating status:", error);
      toast.error(error.message || "Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const currentStepIndex = getCurrentStepIndex();

  const getNextAction = () => {
    if (!isTraveler) return null;
    
    switch (currentStatus) {
      case 'matched':
        return { label: 'Mark as Picked Up', nextStatus: 'in_transit' };
      case 'in_transit':
        return { label: 'Mark as Delivered', nextStatus: 'delivered' };
      default:
        return null;
    }
  };

  const nextAction = getNextAction();

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Delivery Status</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Status Timeline */}
        <div className="relative">
          <div className="flex justify-between mb-6">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.key} className="flex flex-col items-center relative z-10">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      isCompleted 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    } ${isCurrent ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs mt-2 ${isCompleted ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Progress Line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted -z-0">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Timestamps */}
        <div className="space-y-2 mt-4 pt-4 border-t">
          {pickedUpAt && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Picked up:</span>
              <span>{format(new Date(pickedUpAt), "MMM d, yyyy HH:mm")}</span>
            </div>
          )}
          {inTransitAt && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">In transit since:</span>
              <span>{format(new Date(inTransitAt), "MMM d, yyyy HH:mm")}</span>
            </div>
          )}
          {deliveredAt && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivered:</span>
              <span>{format(new Date(deliveredAt), "MMM d, yyyy HH:mm")}</span>
            </div>
          )}
        </div>

        {/* Action Button for Traveler */}
        {nextAction && (
          <Button 
            onClick={() => updateStatus(nextAction.nextStatus)}
            disabled={loading}
            className="w-full mt-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Updating...
              </>
            ) : (
              nextAction.label
            )}
          </Button>
        )}

        {currentStatus === 'delivered' && (
          <Badge className="w-full justify-center mt-4 bg-green-500/10 text-green-500 border-green-500/20">
            <CheckCircle className="w-4 h-4 mr-2" />
            Delivery Complete
          </Badge>
        )}
      </CardContent>
    </Card>
  );
};

export default ParcelStatusWorkflow;
