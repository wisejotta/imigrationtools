import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package, Camera, Upload, MapPin, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const categories = [
  "Gifts & Souvenirs",
  "Documents",
  "Clothing",
  "Electronics",
  "Online Purchases",
  "Personal Items",
  "Medicine (with documentation)",
  "Other",
];

const SendParcel = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    weight: "",
    dimensions: "",
    fromCity: "",
    toCity: "",
    preferredDate: "",
    pickupMethod: "",
    deliveryMethod: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Parcel Request Created!",
      description: "Travelers will be able to see your request and offer to carry your parcel.",
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Send a Parcel</h1>
            <p className="text-muted-foreground">Describe your package and find a trusted traveler</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Parcel Details */}
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-accent" />
                  Parcel Details
                </CardTitle>
                <CardDescription>Describe what you're sending</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Parcel Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., Birthday gifts for family"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={formData.category}
                    onValueChange={(value) => setFormData({...formData, category: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description"
                    placeholder="Describe the contents of your parcel in detail..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={4}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Estimated Weight (kg)</Label>
                    <Input 
                      id="weight" 
                      type="number"
                      placeholder="e.g., 5"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dimensions">Dimensions (L×W×H cm)</Label>
                    <Input 
                      id="dimensions" 
                      placeholder="e.g., 40×30×20"
                      value={formData.dimensions}
                      onChange={(e) => setFormData({...formData, dimensions: e.target.value})}
                    />
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label>Photos of Parcel</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="flex gap-4">
                        <Button type="button" variant="outline">
                          <Camera className="w-4 h-4 mr-2" />
                          Take Photo
                        </Button>
                        <Button type="button" variant="outline">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Add photos of your parcel for transparency
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Route & Logistics */}
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Route & Logistics
                </CardTitle>
                <CardDescription>Where should your parcel go?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fromCity">From City</Label>
                    <Input 
                      id="fromCity" 
                      placeholder="e.g., Paris, France"
                      value={formData.fromCity}
                      onChange={(e) => setFormData({...formData, fromCity: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="toCity">To City</Label>
                    <Input 
                      id="toCity" 
                      placeholder="e.g., New York, USA"
                      value={formData.toCity}
                      onChange={(e) => setFormData({...formData, toCity: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredDate">Preferred Delivery By</Label>
                  <Input 
                    id="preferredDate" 
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pickupMethod">Pickup Preference</Label>
                    <Select 
                      value={formData.pickupMethod}
                      onValueChange={(value) => setFormData({...formData, pickupMethod: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="airport">Meet at Airport</SelectItem>
                        <SelectItem value="home">Home Pickup</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deliveryMethod">Delivery Preference</Label>
                    <Select 
                      value={formData.deliveryMethod}
                      onValueChange={(value) => setFormData({...formData, deliveryMethod: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="airport">Pickup at Airport</SelectItem>
                        <SelectItem value="home">Home Delivery</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Your Budget ($)</Label>
                  <Input 
                    id="budget" 
                    type="number"
                    placeholder="e.g., 50"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Policy Notice */}
            <Card variant="flat">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <FileText className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-2">Item Policy Reminder</h4>
                    <p className="text-sm text-muted-foreground">
                      By submitting this request, you confirm that your parcel does not contain prohibited items 
                      including weapons, illegal substances, hazardous materials, or counterfeit goods. 
                      All parcels are subject to inspection.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" variant="hero" size="lg" className="w-full">
              Create Parcel Request
            </Button>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default SendParcel;
