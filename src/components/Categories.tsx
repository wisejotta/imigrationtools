import { Card, CardContent } from "@/components/ui/card";
import { 
  Gift, 
  FileText, 
  Shirt, 
  Pill, 
  Laptop, 
  Package,
  ShoppingBag,
  Heart
} from "lucide-react";

const categories = [
  { icon: Gift, name: "Gifts & Souvenirs", color: "text-pink-500" },
  { icon: FileText, name: "Documents", color: "text-blue-500" },
  { icon: Shirt, name: "Clothing", color: "text-purple-500" },
  { icon: Pill, name: "Medicine*", color: "text-green-500" },
  { icon: Laptop, name: "Electronics", color: "text-orange-500" },
  { icon: ShoppingBag, name: "Online Purchases", color: "text-teal-500" },
  { icon: Heart, name: "Personal Items", color: "text-red-500" },
  { icon: Package, name: "Other Parcels", color: "text-gray-500" },
];

const Categories = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Can You Send?
          </h2>
          <p className="text-muted-foreground text-lg">
            From documents to gifts, we support a wide range of parcel categories with clear policies.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.name} 
              variant="default"
              className="cursor-pointer group"
            >
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className={`w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${category.color}`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <p className="font-medium">{category.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          *Medicine requires proper documentation. Prohibited items include weapons, drugs, and hazardous materials.
        </p>
      </div>
    </section>
  );
};

export default Categories;
