import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Fuel, Gauge, Zap, Star, ArrowLeft } from "lucide-react";

// Minimal shared sample data (should ideally come from a store/api)
const bikes = [
  { id: 1, name: "Honda CB350 RS", brand: "Honda", price: 249900, originalPrice: 269999, type: "New", rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center", features: ["ABS", "Digital Display", "LED Lights"], specs: { engine: "348cc", mileage: "38 kmpl", power: "20.78 bhp" }, availability: "Available", discount: 7 },
  { id: 2, name: "Bajaj Pulsar NS200", brand: "Bajaj", price: 189900, originalPrice: 199900, type: "New", rating: 4.6, reviews: 89, image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&h=600&fit=crop&crop=center", features: ["Liquid Cooled", "ABS", "Split Seat"], specs: { engine: "199.5cc", mileage: "35 kmpl", power: "24.13 bhp" }, availability: "Available", discount: 5 },
  { id: 3, name: "TVS Apache RTR 160", brand: "TVS", price: 129999, originalPrice: 139999, type: "New", rating: 4.5, reviews: 67, image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop&crop=center", features: ["Racing DNA", "ABS", "Glide Through Tech"], specs: { engine: "159.7cc", mileage: "42 kmpl", power: "15.53 bhp" }, availability: "Available", discount: 7 },
  { id: 4, name: "Honda Activa 6G", brand: "Honda", price: 129999, originalPrice: 139999, type: "New", rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop&crop=center", features: ["Eco Mode", "LED Headlight", "Mobile Charging"], specs: { engine: "109.51cc", mileage: "60 kmpl", power: "7.68 bhp" }, availability: "Available", discount: 6 },
];

const BikeDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const bikeId = Number(id);

  const bike = useMemo(() => bikes.find(b => b.id === bikeId), [bikeId]);

  if (!bike) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <div className="text-muted-foreground">Bike not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-4 py-8">
        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>

        <Card className="overflow-hidden">
          <div className="aspect-video w-full overflow-hidden">
            <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{bike.name}</span>
              <Badge>{bike.brand}</Badge>
            </CardTitle>
            <CardDescription>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                {bike.rating} ({bike.reviews} reviews)
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-4 md:col-span-2">
                <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center"><Fuel className="h-4 w-4 mr-2" /> {bike.specs.engine}</div>
                  <div className="flex items-center"><Gauge className="h-4 w-4 mr-2" /> {bike.specs.mileage}</div>
                  <div className="flex items-center"><Zap className="h-4 w-4 mr-2" /> {bike.specs.power}</div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    {bike.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <Card className="border">
                  <CardHeader>
                    <CardTitle className="text-xl">Price</CardTitle>
                    <CardDescription>
                      <div className="text-2xl font-bold text-primary">₹{bike.price.toLocaleString()}</div>
                      {bike.originalPrice > bike.price && (
                        <div className="text-sm text-muted-foreground line-through">₹{bike.originalPrice.toLocaleString()}</div>
                      )}
                      <div className="mt-2"><Badge className="bg-green-600">{bike.availability}</Badge></div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" onClick={() => document.getElementById("buy")?.scrollIntoView({ behavior: "smooth" })}>Buy Procedure</Button>
                    <Button variant="outline" className="w-full">Add to Wishlist</Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div id="buy" className="mt-10">
              <h3 className="font-semibold text-lg mb-3">Buy Procedure</h3>
              <ol className="list-decimal pl-6 space-y-2 text-sm">
                <li>Submit contact details and preferred variant/color.</li>
                <li>Choose payment method: Full payment or EMI.</li>
                <li>Provide ID proof and address proof for verification.</li>
                <li>If EMI: select plan, down payment, and tenure; complete KYC.</li>
                <li>Pay booking amount to confirm your order.</li>
                <li>Delivery scheduling and PDI (pre-delivery inspection).</li>
              </ol>
              <div className="mt-4 flex gap-2">
                <Button>Start Booking</Button>
                <Button variant="outline" onClick={() => navigate("/insurance")}>Check Insurance Options</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default BikeDetails;