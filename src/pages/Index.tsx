import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bike, 
  Settings, 

  
  Search, 
  Heart, 
  Star, 
  MapPin, 
  Phone, 
  Filter,
  AlertTriangle,
  Wrench,
  Clock,
  User,
  ShoppingCart,
  Eye,
  Fuel,
  Gauge,
  Calendar,
  DollarSign,
  Award,
  Zap,
  Shield,
  Users,
  Menu
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";



const Index = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  // Emergency request & tracking state
  const [selectedMechanic, setSelectedMechanic] = useState<typeof emergencyMechanics[0] | null>(null);
  const [requestStatus, setRequestStatus] = useState<"idle" | "requested" | "accepted" | "arrived">("idle");
  const [userLocation] = useState<{ lat: number; lng: number }>({ lat: 12.9721, lng: 77.5933 }); // demo fixed point
  const [mechanicLocation, setMechanicLocation] = useState<{ lat: number; lng: number } | null>(null);
  const trackingTimerRef = useRef<number | null>(null);
  const acceptTimerRef = useRef<number | null>(null);

  // Insurance quick form state (hamburger menu)
  const [insuranceBikeNo, setInsuranceBikeNo] = useState("");
  const [selectedInsurancePlan, setSelectedInsurancePlan] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "All Bikes", count: 156 },
    { id: "bajaj", name: "Bajaj", count: 45 },
    { id: "honda", name: "Honda", count: 52 },
    { id: "tvs", name: "TVS", count: 38 },
    { id: "second-hand", name: "Second Hand", count: 21 },
  ];



  // Build local image path like /images/bikes/honda-cb350-rs.jpg from the bike name
  const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const localBikeImage = (name: string) => `/images/bikes/${toSlug(name)}.jpg`;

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
    },
    {
      id: 5,
      name: "Bajaj Avenger 220",
      brand: "Bajaj",
      category: "second-hand",
      price: 99999,
      originalPrice: 120000,
      type: "Second Hand",
      rating: 4.3,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1512010099396-a4bf18877bad?w=800&h=600&fit=crop&crop=center",
      features: ["Cruise Control", "Digital Console", "Comfortable Ride"],
      specs: { engine: "220cc", mileage: "35 kmpl", power: "19 bhp" },
      availability: "Available",
      discount: 25
    },
    {
      id: 6,
      name: "TVS Jupiter 125",
      brand: "TVS",
      category: "tvs",
      price: 89999,
      originalPrice: 94999,
      type: "New",
      rating: 4.4,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&h=600&fit=crop&crop=center",
      features: ["Smart Connect", "USB Charging", "LED DRL"],
      specs: { engine: "124.8cc", mileage: "62 kmpl", power: "8.15 bhp" },
      availability: "Available",
      discount: 5
    }
  ];

  const emergencyMechanics = [
    {
      id: 1,
      name: "Quick Fix Motors",
      rating: 4.9,
      distance: "0.8 km",
      phone: "+1-555-0123",
      specialties: ["Engine Repair", "Brake Service", "Electrical"],
      availability: "Available Now",
      responseTime: "15 mins"
    },
    {
      id: 2,
      name: "Roadside Rescue",
      rating: 4.7,
      distance: "1.2 km",
      phone: "+1-555-0456",
      specialties: ["Towing", "Battery Jump", "Tire Change"],
      availability: "Available Now",
      responseTime: "20 mins"
    },
    {
      id: 3,
      name: "MotoFix Pro",
      rating: 4.8,
      distance: "2.1 km",
      phone: "+1-555-0789",
      specialties: ["Engine Diagnostics", "Fuel System", "Transmission"],
      availability: "Busy - 30 min wait",
      responseTime: "45 mins"
    }
  ];

  // Price analytics (current vs original)
  const priceInsights = useMemo(() => {
    if (!bikes.length) return null;
    const withDiscount = bikes.map(b => ({
      ...b,
      discountPct: Math.round(((b.originalPrice - b.price) / b.originalPrice) * 100)
    }));
    const avgDiscount = Math.round(withDiscount.reduce((s, b) => s + b.discountPct, 0) / withDiscount.length);
    const bestDeal = withDiscount.reduce((a, b) => (b.discountPct > a.discountPct ? b : a), withDiscount[0]);

    const perBrand: Record<string, { avg: number; count: number } & any> = {};
    for (const b of withDiscount) {
      const key = b.brand;
      if (!perBrand[key]) perBrand[key] = { sum: 0, count: 0 };
      perBrand[key].sum += b.discountPct;
      perBrand[key].count += 1;
    }
    const brandAverages = Object.entries(perBrand).map(([brand, v]: any) => ({
      brand,
      avg: Math.round(v.sum / v.count),
      count: v.count,
    })).sort((a, b) => b.avg - a.avg);

    // Dev log (one-time)
    console.groupCollapsed("Price Insights");
    console.log({ avgDiscount, bestDeal: { name: bestDeal.name, discountPct: bestDeal.discountPct }, brandAverages });
    console.groupEnd();

    return { avgDiscount, bestDeal, brandAverages };
  }, [bikes]);

  const filteredBikes = bikes.filter(bike => {
    const matchesCategory = activeCategory === "all" || bike.category === activeCategory;
    const matchesSearch = bike.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bike.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (bikeId: number) => {
    setFavorites(prev => 
      prev.includes(bikeId) 
        ? prev.filter(id => id !== bikeId)
        : [...prev, bikeId]
    );
    toast({
      title: favorites.includes(bikeId) ? "Removed from favorites" : "Added to favorites",
      description: favorites.includes(bikeId) ? "Bike removed from your favorites" : "Bike added to your favorites",
    });
  };

  // Emergency request & tracking helpers
  const resetEmergency = () => {
    if (trackingTimerRef.current) {
      clearInterval(trackingTimerRef.current);
      trackingTimerRef.current = null;
    }
    if (acceptTimerRef.current) {
      clearTimeout(acceptTimerRef.current);
      acceptTimerRef.current = null;
    }
    setRequestStatus("idle");
    setSelectedMechanic(null);
    setMechanicLocation(null);
  };

  const startTracking = (startPos?: { lat: number; lng: number }) => {
    const start = startPos ?? mechanicLocation ?? { lat: userLocation.lat + 0.02, lng: userLocation.lng - 0.02 };
    setMechanicLocation(start);
    let step = 0;
    const totalSteps = 20; // ~20 seconds
    trackingTimerRef.current = window.setInterval(() => {
      step += 1;
      const lat = start.lat + (userLocation.lat - start.lat) * (step / totalSteps);
      const lng = start.lng + (userLocation.lng - start.lng) * (step / totalSteps);
      setMechanicLocation({ lat, lng });
      if (step >= totalSteps) {
        if (trackingTimerRef.current) {
          clearInterval(trackingTimerRef.current);
          trackingTimerRef.current = null;
        }
        setRequestStatus("arrived");
        toast({ title: "Mechanic arrived", description: "Your mechanic has reached your location." });
      }
    }, 1000);
  };

  const requestMechanic = (mechanic: typeof emergencyMechanics[0]) => {
    setSelectedMechanic(mechanic);
    setRequestStatus("requested");
    toast({ title: "Request sent", description: `Waiting for ${mechanic.name} to accept...` });

    // Simulate mechanic acceptance after a short delay
    acceptTimerRef.current = window.setTimeout(() => {
      setRequestStatus("accepted");
      // Set a single location update near the user (no animation)
      const next = { lat: userLocation.lat + 0.01, lng: userLocation.lng - 0.01 };
      setMechanicLocation(next);
      toast({ title: "Request accepted", description: `${mechanic.name} shared current location.` });
      // No tracking/animation
    }, 2000);
  };

  // Call-based flow: open dialer and mark request as pending
  const callMechanic = (mechanic: typeof emergencyMechanics[0]) => {
    setSelectedMechanic(mechanic);
    setRequestStatus("requested");
    // Try to open the phone dialer
    try {
      const tel = mechanic.phone.replace(/[^+0-9]/g, "");
      window.location.href = `tel:${tel}`;
    } catch (_) {}
    toast({ title: "Calling...", description: `Dialing ${mechanic.name}` });

    // Auto-accept after a short delay with a single static location update
    if (acceptTimerRef.current) {
      clearTimeout(acceptTimerRef.current);
      acceptTimerRef.current = null;
    }
    acceptTimerRef.current = window.setTimeout(() => {
      setRequestStatus("accepted");
      const next = { lat: userLocation.lat + 0.01, lng: userLocation.lng - 0.01 };
      setMechanicLocation(next);
      toast({ title: "Request accepted", description: `${mechanic.name} shared current location.` });
    }, 2000);
  };

  // Mark accepted without animation, just place mechanic near the user
  const markAccepted = () => {
    if (!selectedMechanic) return;
    setRequestStatus("accepted");
    const next = { lat: userLocation.lat + 0.01, lng: userLocation.lng - 0.01 };
    setMechanicLocation(next);
    toast({ title: "Request accepted", description: `${selectedMechanic.name} shared current location.` });
  };

  const distanceKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
    const R = 6371; // km
    const toRad = (v: number) => (v * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const sinDLat = Math.sin(dLat / 2);
    const sinDLon = Math.sin(dLon / 2);
    const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
    const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    return R * c;
  };

  const projectToBox = (
    pt: { lat: number; lng: number },
    a: { lat: number; lng: number },
    b: { lat: number; lng: number }
  ) => {
    const latMin = Math.min(a.lat, b.lat) - 0.002;
    const latMax = Math.max(a.lat, b.lat) + 0.002;
    const lngMin = Math.min(a.lng, b.lng) - 0.002;
    const lngMax = Math.max(a.lng, b.lng) + 0.002;
    const x = (pt.lng - lngMin) / Math.max(0.000001, (lngMax - lngMin));
    const y = 1 - (pt.lat - latMin) / Math.max(0.000001, (latMax - latMin));
    return { left: `${Math.min(100, Math.max(0, x * 100))}%`, top: `${Math.min(100, Math.max(0, y * 100))}%` };
  };

  useEffect(() => {
    return () => {
      // cleanup on unmount
      resetEmergency();
    };
  }, []);

  const getStatusColor = (status: string) => {
    if (status.includes("Available")) return "bg-green-500";
    if (status.includes("Busy")) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-soft border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Hamburger menu - converted to a left sheet with accordion and scroll */}
              <div className="relative">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="rounded-lg bg-white/10 text-white border-white/40 hover:bg-white/20">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-5/6 sm:w-96 p-0">
                    <div className="p-4 border-b">
                      <SheetHeader>
                        <SheetTitle>Menu</SheetTitle>
                        <SheetDescription>Quick actions</SheetDescription>
                      </SheetHeader>
                    </div>
                    <ScrollArea className="h-[calc(100vh-80px)] p-4">
                      <Accordion type="single" collapsible className="w-full">
                        {/* Profile update */}
                        <AccordionItem value="profile">
                          <AccordionTrigger>Profile</AccordionTrigger>
                          <AccordionContent>
                            <Card>
                              <CardHeader>
                                <CardTitle>Update Profile</CardTitle>
                                <CardDescription>Update your details</CardDescription>
                              </CardHeader>
                              <CardContent>
                                <form className="grid grid-cols-1 gap-3">
                                  <Input placeholder="Name" />
                                  <Input placeholder="Mobile number" type="tel" />
                                  <Input placeholder="Email" type="email" />
                                  <Button type="button" className="bg-primary">Save</Button>
                                </form>
                              </CardContent>
                            </Card>
                          </AccordionContent>
                        </AccordionItem>

                        {/* Bike Loan */}
                        <AccordionItem value="loan">
                          <AccordionTrigger>Bike Loan</AccordionTrigger>
                          <AccordionContent>
                            <Card>
                              <CardHeader>
                                <CardTitle>EMI Calculator & Eligibility</CardTitle>
                                <CardDescription>Quick tools</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="grid grid-cols-1 gap-2">
                                  <Input id="loan-amount" placeholder="Loan amount (₹)" type="number" />
                                  <Input id="loan-rate" placeholder="Interest rate (% p.a.)" type="number" />
                                  <Input id="loan-tenure" placeholder="Tenure (months)" type="number" />
                                  <Button
                                    type="button"
                                    onClick={() => {
                                      const P = Number((document.getElementById('loan-amount') as HTMLInputElement)?.value || 0);
                                      const R = Number((document.getElementById('loan-rate') as HTMLInputElement)?.value || 0) / 1200; // monthly
                                      const N = Number((document.getElementById('loan-tenure') as HTMLInputElement)?.value || 0);
                                      if (P && R && N) {
                                        const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
                                        alert(`Estimated EMI: ₹${emi.toFixed(2)}`);
                                      } else {
                                        alert('Please enter valid loan details');
                                      }
                                    }}
                                  >
                                    Calculate EMI
                                  </Button>
                                </div>
                                <div className="grid grid-cols-1 gap-2 pt-2">
                                  <Input placeholder="Monthly income (₹)" type="number" />
                                  <Input placeholder="Existing EMIs (₹)" type="number" />
                                  <Button type="button" variant="outline">Check Eligibility</Button>
                                </div>
                              </CardContent>
                            </Card>
                          </AccordionContent>
                        </AccordionItem>

                        {/* Insurance */}
                        <AccordionItem value="insurance">
                          <AccordionTrigger>Bike Insurance</AccordionTrigger>
                          <AccordionContent>
                            <Card>
                              <CardHeader>
                                <CardTitle>Choose Plan</CardTitle>
                                <CardDescription>Enter bike number and choose plan</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <Input
                                  placeholder="Bike Number (e.g., TN 09 AB 1234)"
                                  value={insuranceBikeNo}
                                  onChange={(e) => setInsuranceBikeNo(e.target.value)}
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  {[
                                    { id: 'basic', name: 'Basic', price: '₹999/yr' },
                                    { id: 'standard', name: 'Standard', price: '₹1,999/yr' },
                                    { id: 'premium', name: 'Premium', price: '₹2,999/yr' },
                                  ].map(plan => (
                                    <Button
                                      key={plan.id}
                                      type="button"
                                      variant={selectedInsurancePlan === plan.id ? 'default' : 'outline'}
                                      onClick={() => setSelectedInsurancePlan(plan.id)}
                                    >
                                      {plan.name} • {plan.price}
                                    </Button>
                                  ))}
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    type="button"
                                    onClick={() => {
                                      if (!insuranceBikeNo || !selectedInsurancePlan) {
                                        alert('Please enter bike number and select a plan');
                                        return;
                                      }
                                      alert(`Bike: ${insuranceBikeNo}\nPlan: ${selectedInsurancePlan}\nProceeding to Insurance page...`);
                                      navigate('/insurance');
                                    }}
                                  >
                                    Continue
                                  </Button>
                                  <Button variant="outline" onClick={() => navigate('/insurance')}>Open Insurance</Button>
                                </div>
                              </CardContent>
                            </Card>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="p-2 gradient-primary rounded-xl">
                <Bike className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">BikeHub</h1>
                <p className="text-sm text-muted-foreground">Premium Bike Experience</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* All Bikes CTA */}
              <Button className="bg-white text-primary hover:bg-white/90 font-semibold" onClick={() => navigate('/models')}>
                All Bikes
              </Button>
              {/* Search Button */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="rounded-full h-10 w-10 p-0 bg-white/10 text-white border-white/40 hover:bg-white/20">
                    <Search className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh]">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Search className="h-5 w-5" />
                      <span>Search & Filter</span>
                    </DialogTitle>
                    <DialogDescription>
                      Search for bikes, brands, or models
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search for bikes, brands, or models..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    {/* Available Bikes */}
                    <ScrollArea className="h-96">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
                        {filteredBikes.length === 0 ? (
                          <div className="col-span-full text-center py-8">
                            <div className="text-muted-foreground">No bikes found matching your search</div>
                          </div>
                        ) : (
                          filteredBikes.map((bike) => (
                            <Card key={bike.id} className="hover:shadow-medium transition-smooth">
                              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                                <img 
                                  src={bike.image} 
                                  alt={bike.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.src = `https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop&crop=center`;
                                  }}
                                />
                                <div className="absolute top-2 right-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 w-8 p-0 bg-white/90 backdrop-blur-sm"
                                    onClick={() => toggleFavorite(bike.id)}
                                  >
                                    <Heart className={`h-4 w-4 ${favorites.includes(bike.id) ? 'fill-red-500 text-red-500' : ''}`} />
                                  </Button>
                                </div>
                                {bike.discount > 0 && (
                                  <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                                    {bike.discount}% OFF
                                  </Badge>
                                )}
                              </div>
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="font-semibold text-lg">{bike.name}</h3>
                                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                      <span>{bike.rating}</span>
                                      <span>({bike.reviews})</span>
                                    </div>
                                  </div>
                                  <Badge variant={bike.type === "New" ? "default" : "secondary"}>
                                    {bike.type}
                                  </Badge>
                                </div>
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <div className="text-2xl font-bold text-primary">₹{bike.price.toLocaleString()}</div>
                                    {bike.originalPrice > bike.price && (
                                      <div className="text-sm text-muted-foreground line-through">₹{bike.originalPrice.toLocaleString()}</div>
                                    )}
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mb-3">
                                  <div className="flex items-center">
                                    <Fuel className="h-3 w-3 mr-1" />
                                    {bike.specs.engine}
                                  </div>
                                  <div className="flex items-center">
                                    <Gauge className="h-3 w-3 mr-1" />
                                    {bike.specs.mileage}
                                  </div>
                                  <div className="flex items-center">
                                    <Zap className="h-3 w-3 mr-1" />
                                    {bike.specs.power}
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <Button className="flex-1" size="sm" onClick={() => navigate(`/bike/${bike.id}`)}>
                                    <Eye className="h-4 w-4 mr-1" />
                                    View Details
                                  </Button>
                                  <Button variant="outline" size="sm" onClick={() => navigate(`/bike/${bike.id}#buy`)}>
                                    <ShoppingCart className="h-4 w-4 mr-1" />
                                    Buy Details
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                </DialogContent>
              </Dialog>
              
              {/* Emergency Button */}
              <Dialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
                <DialogTrigger asChild>
                  <Button variant="destructive" className="animate-pulse-glow">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Emergency Services
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Wrench className="h-5 w-5 text-destructive" />
                      <span>Emergency Services</span>
                    </DialogTitle>
                    <DialogDescription>
                      Get instant help. Contact support or request a nearby mechanic.
                    </DialogDescription>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-sm">
                      <div className="p-3 rounded-lg border bg-white/60">
                        <div className="font-semibold mb-1">24/7 Support</div>
                        <div>Customer care: <a href="tel:+15550123456" className="text-primary hover:underline">+1 555 012 3456</a></div>
                        <div>WhatsApp: <a href="https://wa.me/15550123456" target="_blank" rel="noreferrer" className="text-primary hover:underline">+1 555 012 3456</a></div>
                      </div>
                      <div className="p-3 rounded-lg border bg-white/60">
                        <div className="font-semibold mb-1">Nearest Mechanic</div>
                        <div>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('bike mechanic near me')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:underline"
                          >
                            Open in Google Maps
                          </a>
                        </div>
                      </div>
                    </div>
                  </DialogHeader>
                  <div className="space-y-4">
                    {selectedMechanic && requestStatus !== "idle" ? (
                      <Card className="hover:shadow-medium transition-smooth">
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span>Emergency Request</span>
                            <Badge variant="secondary" className="capitalize">{requestStatus}</Badge>
                          </CardTitle>
                          <CardDescription>
                            {requestStatus === "requested" && `Waiting for ${selectedMechanic.name} to accept...`}
                            {requestStatus === "accepted" && `${selectedMechanic.name} is on the way.`}
                            {requestStatus === "arrived" && `${selectedMechanic.name} has arrived.`}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="text-sm">
                            <div className="font-semibold">Mechanic: {selectedMechanic.name}</div>
                            <div className="text-muted-foreground flex items-center gap-2">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>{selectedMechanic.rating}</span>
                              <span>•</span>
                              <MapPin className="h-3 w-3" /> {selectedMechanic.distance}
                            </div>
                          </div>

                          {(requestStatus === "accepted" || requestStatus === "arrived") && (
                            <div>
                              <div className="relative w-full h-56 rounded-md border bg-white/70 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50" />
                                <div className="absolute inset-2 rounded-md border border-dashed" />

                                {/* Mechanic marker */}
                                {mechanicLocation && (
                                  <div
                                    className="absolute -translate-x-1/2 -translate-y-1/2"
                                    style={projectToBox(
                                      mechanicLocation,
                                      userLocation,
                                      { lat: userLocation.lat + 0.02, lng: userLocation.lng - 0.02 }
                                    )}
                                  >
                                    <div className="w-3 h-3 rounded-full bg-red-500 shadow" />
                                    <span className="ml-1 text-xs bg-white px-1 rounded shadow">Mechanic</span>
                                  </div>
                                )}

                                {/* User marker */}
                                <div
                                  className="absolute -translate-x-1/2 -translate-y-1/2"
                                  style={projectToBox(
                                    userLocation,
                                    userLocation,
                                    mechanicLocation ?? { lat: userLocation.lat + 0.02, lng: userLocation.lng - 0.02 }
                                  )}
                                >
                                  <div className="w-3 h-3 rounded-full bg-blue-600 shadow" />
                                  <span className="ml-1 text-xs bg-white px-1 rounded shadow">You</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between mt-3">
                                <div className="text-sm text-muted-foreground">
                                  {mechanicLocation
                                    ? `${distanceKm(userLocation, mechanicLocation).toFixed(2)} km away`
                                    : "Awaiting acceptance..."}
                                </div>
                                <div className="space-x-2">
                                  <Button variant="outline" onClick={resetEmergency}>Cancel</Button>
                                  <Button onClick={() => setShowEmergencyDialog(false)}>Close</Button>
                                </div>
                              </div>
                            </div>
                          )}

                          {requestStatus === "requested" && (
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="outline" onClick={resetEmergency}>Cancel</Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ) : (
                      <>
                        {emergencyMechanics.map((mechanic) => (
                          <Card key={mechanic.id} className="hover:shadow-medium transition-smooth">
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2">
                                    <div className={`w-3 h-3 rounded-full ${getStatusColor(mechanic.availability)}`} />
                                    <h3 className="font-semibold">{mechanic.name}</h3>
                                    <div className="flex items-center space-x-1">
                                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                      <span className="text-sm">{mechanic.rating}</span>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                    <div className="flex items-center space-x-1">
                                      <MapPin className="h-3 w-3" />
                                      <span>{mechanic.distance}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Clock className="h-3 w-3" />
                                      <span>{mechanic.responseTime}</span>
                                    </div>
                                  </div>
                                  <div className="flex flex-wrap gap-1">
                                    {mechanic.specialties.map((specialty, idx) => (
                                      <Badge key={idx} variant="secondary" className="text-xs">
                                        {specialty}
                                      </Badge>
                                    ))}
                                  </div>
                                  <Badge 
                                    variant={mechanic.availability.includes("Available") ? "default" : "secondary"}
                                    className={mechanic.availability.includes("Available") ? "bg-green-500" : ""}
                                  >
                                    {mechanic.availability}
                                  </Badge>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" onClick={() => callMechanic(mechanic)}>
                                    <Phone className="h-4 w-4 mr-2" />
                                    Call
                                  </Button>
                                  <Button onClick={() => requestMechanic(mechanic)} className="bg-green-500 hover:bg-green-600">
                                    Request
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="default" onClick={() => navigate("/rent")}>
                <Bike className="h-4 w-4 mr-2" />
                Rent a Bike
              </Button> 
              <Button className="bg-black hover:bg-black/90 text-white border-0" onClick={() => {
                toast({
                  title: "Logged Out",
                  description: "Successfully logged out",
                });
                navigate("/");
              }}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section
  className="relative min-h-screen flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
  style={{ backgroundImage: "url('/images/home-bg.jpg')" }}
>
  {/* Dark overlay for readability */}
  <div className="absolute inset-0 bg-black/50"></div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="text-left max-w-4xl">
      <h2 className="text-6xl md:text-7xl font-extrabold uppercase tracking-wide text-white mb-6 animate-slideUpFade">
        Your Trusted Bike Marketplace
      </h2>
    </div>
  </div>
</section>






      

      {/* Categories */}
      <section className="py-8 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="mb-8 flex w-full gap-3 overflow-x-auto rounded-2xl bg-white/70 p-2 shadow-soft backdrop-blur supports-[backdrop-filter]:bg-white/50">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="group relative flex min-w-[160px] items-center gap-3 rounded-xl border border-transparent bg-white/60 px-4 py-3 text-sm font-medium text-slate-700 transition-smooth hover:bg-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-orange-500 data-[state=active]:text-white data-[state=active]:shadow-[0_8px_24px_rgba(0,0,0,.12)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 overflow-hidden group-data-[state=active]:bg-white/20">
                    {category.id === "all" ? (
                      <Bike className="h-5 w-5 text-slate-600 group-data-[state=active]:text-white" />
                    ) : (
                      <Bike className="h-5 w-5 text-slate-600 group-data-[state=active]:text-white" />
                    )}
                  </span>
                  <span className="flex flex-col text-left">
                    <span className="leading-tight">{category.name}</span>
                    <span className="text-xs opacity-70">{category.count} bikes</span>
                  </span>
                  <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-slate-200/60 group-hover:ring-slate-300/80 group-data-[state=active]:ring-white/30"></span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* All Models with Images */}
          {activeCategory === "all" && (
            <div className="mt-8">
              <h4 className="text-lg font-bold text-primary mb-4">All Bike Models</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {bikes.map((bike) => (
                  <div key={bike.id} className="bg-white rounded-lg shadow-soft p-3 flex flex-col items-center">
                    <img
                      src={localBikeImage(bike.name)}
                      alt={bike.name}
                      className="w-24 h-16 object-cover rounded mb-2"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = (bikes.find(b => b.id === bike.id)?.image) || localBikeImage(bike.name); }}
                    />
                    <div className="text-center">
                      <div className="font-semibold text-primary text-sm">{bike.name}</div>
                      <div className="text-xs text-muted-foreground">{bike.brand}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bike Listings */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Price Insights */}
          {priceInsights && (
            <Card className="mb-8 border-0 bg-gradient-to-r from-white to-slate-50 shadow-soft">
              <CardHeader className="pb-2">
                <CardTitle className="text-primary">Price Insights</CardTitle>
                <CardDescription>Current vs original pricing across all models</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="text-xs text-muted-foreground">Average Discount</div>
                  <div className="text-2xl font-bold text-primary">{priceInsights.avgDiscount}%</div>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="text-xs text-muted-foreground">Best Deal</div>
                  <div className="text-sm font-medium">{priceInsights.bestDeal.name}</div>
                  <div className="text-lg font-bold text-green-600">-{Math.round(((priceInsights.bestDeal.originalPrice - priceInsights.bestDeal.price) / priceInsights.bestDeal.originalPrice) * 100)}%</div>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="text-xs text-muted-foreground">Top Brand by Avg Discount</div>
                  <div className="text-sm font-medium">{priceInsights.brandAverages[0]?.brand}</div>
                  <div className="text-lg font-bold text-primary">{priceInsights.brandAverages[0]?.avg}%</div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-primary">Available Bikes</h3>
              <p className="text-muted-foreground">{filteredBikes.length} bikes found</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBikes.map((bike) => (
              <Card key={bike.id} className="group hover:shadow-strong transition-smooth bg-white/95 backdrop-blur-sm border-0 overflow-hidden">
                <div className="relative">
                  <img
                    src={localBikeImage(bike.name)}
                    alt={bike.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = (bikes.find(b => b.id === bike.id)?.image) || localBikeImage(bike.name); }}
                  />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    {bike.discount > 0 && (
                      <Badge className="bg-destructive text-white">
                        -{bike.discount}%
                      </Badge>
                    )}
                    <Badge variant={bike.type === "New" ? "default" : "secondary"}>
                      {bike.type}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-4 right-4 h-8 w-8 p-0 bg-white/90 backdrop-blur-sm"
                    onClick={() => toggleFavorite(bike.id)}
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(bike.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                  </Button>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-primary group-hover:text-accent transition-smooth">
                        {bike.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Bike className="h-5 w-5 text-primary" />
                        <p className="text-sm text-muted-foreground">{bike.brand}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{bike.rating}</span>
                      <span className="text-xs text-muted-foreground">({bike.reviews})</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {bike.features.map((feature, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <Gauge className="h-3 w-3 mx-auto mb-1 text-primary" />
                      <div className="font-medium">{bike.specs.engine}</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <Fuel className="h-3 w-3 mx-auto mb-1 text-primary" />
                      <div className="font-medium">{bike.specs.mileage}</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <Zap className="h-3 w-3 mx-auto mb-1 text-primary" />
                      <div className="font-medium">{bike.specs.power}</div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-bold text-primary">₹{bike.price}</div>
                      {bike.originalPrice > bike.price && (
                        <div className="text-sm text-muted-foreground line-through">
                          ₹{bike.originalPrice}
                        </div>
                      )}
                    </div>
                    <Badge className="bg-green-500 text-white">
                      {bike.availability}
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="group-hover:border-primary transition-smooth">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button className="gradient-primary text-white">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Buy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">Why Choose BikeHub?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the best in bike buying, renting, and servicing with our comprehensive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center group-hover:shadow-glow transition-smooth">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-primary mb-2">Verified Quality</h4>
              <p className="text-muted-foreground">All bikes are thoroughly inspected and certified.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 gradient-accent rounded-full flex items-center justify-center group-hover:shadow-glow transition-smooth">
                <Wrench className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-primary mb-2">24/7 Service</h4>
              <p className="text-muted-foreground">Emergency roadside assistance whenever you need it.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center group-hover:shadow-glow transition-smooth">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-primary mb-2">Best Prices</h4>
              <p className="text-muted-foreground">Competitive pricing with exclusive deals and offers.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 gradient-accent rounded-full flex items-center justify-center group-hover:shadow-glow transition-smooth">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-primary mb-2">Community</h4>
              <p className="text-muted-foreground">Join thousands of satisfied customers and bike enthusiasts.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;