import { useMemo, useState } from "react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bike, Star } from "lucide-react";

// Reuse the same structure from dashboard so data feels consistent
const bikes = [
  {
    id: 1,
    name: "Honda CB350 RS",
    brand: "Honda",
    category: "honda",
    price: 249900,
    originalPrice: 269999,
    type: "New",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center",
    features: ["ABS", "Digital Display", "LED Lights"],
    specs: { engine: "348cc", mileage: "38 kmpl", power: "20.78 bhp" },
    availability: "Available",
    discount: 7
  },
  {
    id: 2,
    name: "Bajaj Pulsar NS200",
    brand: "Bajaj",
    category: "bajaj",
    price: 189900,
    originalPrice: 199900,
    type: "New",
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center",
    features: ["Liquid Cooled", "ABS", "Split Seat"],
    specs: { engine: "199.5cc", mileage: "35 kmpl", power: "24.13 bhp" },
    availability: "Available",
    discount: 5
  },
  {
    id: 3,
    name: "TVS Apache RTR 160",
    brand: "TVS",
    category: "tvs",
    price: 129999,
    originalPrice: 139999,
    type: "New",
    rating: 4.5,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop&crop=center",
    features: ["Racing DNA", "ABS", "Glide Through Tech"],
    specs: { engine: "159.7cc", mileage: "42 kmpl", power: "15.53 bhp" },
    availability: "Available",
    discount: 7
  },
  {
    id: 4,
    name: "Honda Activa 6G",
    brand: "Honda",
    category: "honda",
    price: 129999,
    originalPrice: 139999,
    type: "New",
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop&crop=center",
    features: ["Eco Mode", "LED Headlight", "Mobile Charging"],
    specs: { engine: "109.51cc", mileage: "60 kmpl", power: "7.68 bhp" },
    availability: "Available",
    discount: 6
  }
];

const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const localBikeImage = (name: string) => `/images/bikes/${toSlug(name)}.jpg`;

const Models = () => {
  const [activeBrand, setActiveBrand] = useState<string>("all");

  // Only available bikes
  const availableBikes = bikes.filter(b => String(b.availability).toLowerCase().includes("available"));

  // Compute brands present in available list
  const brands = useMemo(() => {
    const set = new Set<string>(availableBikes.map(b => b.brand));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = availableBikes.filter(b => activeBrand === "all" || b.brand.toLowerCase() === activeBrand);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-soft">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Bike className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">All Bikes</h1>
              <p className="text-white/80 text-xs">Showing available brand models</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="all" className="w-full" onValueChange={v => setActiveBrand(v)}>
          <TabsList className="mb-6 flex flex-wrap gap-2">
            {brands.map(b => {
              const val = b.toLowerCase();
              return (
                <TabsTrigger key={b} value={val} className="capitalize">
                  {b}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {brands.map(b => {
            const val = b.toLowerCase();
            const list = availableBikes.filter(x => val === "all" || x.brand.toLowerCase() === val);
            return (
              <TabsContent key={b} value={val}>
                {list.length === 0 ? (
                  <div className="text-muted-foreground text-center py-12">No available bikes for {b}</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {list.map(bike => (
                      <Card key={bike.id} className="hover:shadow-medium transition-smooth">
                        <div className="aspect-video relative overflow-hidden rounded-t-lg">
                          <img
                            src={localBikeImage(bike.name)}
                            alt={bike.name}
                            className="w-full h-full object-cover"
                            onError={e => {
                              (e.currentTarget as HTMLImageElement).src = bike.image;
                            }}
                          />
                          <Badge className="absolute top-2 left-2 bg-green-600">Available</Badge>
                        </div>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{bike.name}</CardTitle>
                          <CardDescription className="capitalize">{bike.brand}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="text-2xl font-bold text-primary">₹{bike.price.toLocaleString()}</div>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                              {bike.rating}
                            </div>
                          </div>
                          {bike.originalPrice > bike.price && (
                            <div className="text-sm text-muted-foreground line-through">₹{bike.originalPrice.toLocaleString()}</div>
                          )}
                          <div className="mt-4 flex gap-2">
                            <Button className="flex-1">View Details</Button>
                            <Button variant="outline" className="flex-1">Add to Cart</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </main>
    </div>
  );
};

export default Models;