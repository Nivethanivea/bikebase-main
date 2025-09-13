import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Bike, Calendar, Clock, DollarSign, ShoppingCart } from "lucide-react";

// UI components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

// Types
type Unit = "hour" | "day" | "week" | "month";

interface RentalBike {
  id: number;
  name: string;
  brand: string;
  image: string;
  rates: {
    hour: number;
    day: number;
    week: number;
    month: number;
  };
  features: string[];
}

const RENTAL_BIKES: RentalBike[] = [
  {
    id: 101,
    name: "Honda CB350 RS",
    brand: "Honda",
    image: "/images/bikes/honda-cb350-rs.jpg",
    rates: { hour: 199, day: 1299, week: 6999, month: 21999 },
    features: ["ABS", "LED Lights", "Digital Console"],
  },
  {
    id: 102,
    name: "Bajaj Pulsar NS200",
    brand: "Bajaj",
    image: "/images/bikes/bajaj-pulsar-ns200.jpg",
    rates: { hour: 179, day: 1199, week: 6499, month: 19999 },
    features: ["Liquid Cooled", "ABS", "Split Seat"],
  },
  {
    id: 103,
    name: "TVS Apache RTR 160",
    brand: "TVS",
    image: "/images/bikes/tvs-apache-rtr-160.jpg",
    rates: { hour: 149, day: 999, week: 5599, month: 16999 },
    features: ["Racing DNA", "ABS", "Glide Through Tech"],
  },
  {
    id: 104,
    name: "Honda Activa 6G",
    brand: "Honda",
    image: "/images/bikes/honda-activa-6g.jpg",
    rates: { hour: 99, day: 699, week: 3999, month: 12999 },
    features: ["Eco Mode", "LED Headlight", "Mobile Charging"],
  },
  {
    id: 105,
    name: "TVS Jupiter 125",
    brand: "TVS",
    image: "/images/bikes/tvs-jupiter-125.jpg",
    rates: { hour: 95, day: 649, week: 3699, month: 11499 },
    features: ["Eco Thrust", "LED Lights", "Comfort Seat"],
  },
];

interface SelectionState {
  unit: Unit;
  qty: number; // number of hours/days/weeks/months
}

const defaultSelection: SelectionState = { unit: "day", qty: 1 };

const Rent = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Per-bike selection state
  const [selections, setSelections] = useState<Record<number, SelectionState>>({});

  const setUnit = (id: number, unit: Unit) =>
    setSelections((s) => ({ ...s, [id]: { ...(s[id] ?? defaultSelection), unit } }));

  const setQty = (id: number, qty: number) =>
    setSelections((s) => ({ ...s, [id]: { ...(s[id] ?? defaultSelection), qty } }));

  const priceFor = (bike: RentalBike) => {
    const sel = selections[bike.id] ?? defaultSelection;
    const rate = bike.rates[sel.unit];
    return rate * Math.max(1, Math.floor(sel.qty || 0));
  };

  const summary = useMemo(() => {
    const items = RENTAL_BIKES.filter((b) => (selections[b.id]?.qty ?? 0) > 0).map((b) => ({
      id: b.id,
      name: b.name,
      unit: (selections[b.id]?.unit ?? defaultSelection.unit) as Unit,
      qty: Math.max(1, Math.floor(selections[b.id]?.qty ?? defaultSelection.qty)),
      total: priceFor(b),
    }));
    const total = items.reduce((s, i) => s + i.total, 0);
    return { items, total };
  }, [selections]);

  const handleRentNow = (bike: RentalBike) => {
    const sel = selections[bike.id] ?? defaultSelection;
    toast({
      title: "Rental added",
      description: `${bike.name} • ${sel.qty} ${sel.unit}${sel.qty > 1 ? "s" : ""} • Total ₹${priceFor(bike).toLocaleString()}`,
    });
  };

  const handleCheckout = () => {
    if (summary.items.length === 0) {
      toast({ title: "No rentals selected", description: "Add a bike to proceed." });
      return;
    }
    toast({
      title: "Rental request submitted",
      description: `Items: ${summary.items.length} • Total ₹${summary.total.toLocaleString()}`,
    });
    // Navigate back or to a confirmation page as needed
    // navigate("/dashboard");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <Bike className="h-5 w-5" /> Rent a Bike
        </h1>
        <Button variant="outline" onClick={() => navigate("/dashboard")}>Back to Dashboard</Button>
      </div>

      {/* Summary Bar */}
      <Card className="mb-6">
        <CardContent className="p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <ShoppingCart className="h-4 w-4" />
            <span>
              {summary.items.length > 0
                ? `${summary.items.length} item${summary.items.length > 1 ? "s" : ""} selected`
                : "No items selected"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-primary font-semibold">
              <DollarSign className="h-4 w-4" />
              <span>Total: ₹{summary.total.toLocaleString()}</span>
            </div>
            <Button onClick={handleCheckout} disabled={summary.items.length === 0}>Checkout</Button>
          </div>
        </CardContent>
      </Card>

      {/* Bikes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {RENTAL_BIKES.map((bike) => {
          const sel = selections[bike.id] ?? defaultSelection;
          return (
            <Card key={bike.id} className="hover:shadow-medium transition-smooth">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <img src={bike.image} alt={bike.name} className="w-28 h-20 object-cover rounded-md border" />
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {bike.name}
                      <Badge variant="secondary">{bike.brand}</Badge>
                    </CardTitle>
                    <CardDescription className="mt-1 flex flex-wrap gap-2">
                      {bike.features.map((f, i) => (
                        <Badge key={i} variant="outline" className="text-xs">{f}</Badge>
                      ))}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Rates */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                  <div className="rounded-md border p-2 flex items-center justify-center gap-1">
                    <Clock className="h-4 w-4" /> ₹{bike.rates.hour}
                    <span className="text-muted-foreground">/hr</span>
                  </div>
                  <div className="rounded-md border p-2 flex items-center justify-center gap-1">
                    <Calendar className="h-4 w-4" /> ₹{bike.rates.day}
                    <span className="text-muted-foreground">/day</span>
                  </div>
                  <div className="rounded-md border p-2 flex items-center justify-center gap-1">
                    <span className="font-medium">W</span> ₹{bike.rates.week}
                    <span className="text-muted-foreground">/week</span>
                  </div>
                  <div className="rounded-md border p-2 flex items-center justify-center gap-1">
                    <span className="font-medium">M</span> ₹{bike.rates.month}
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>

                {/* Selection */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <Select value={sel.unit} onValueChange={(v) => setUnit(bike.id, v as Unit)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hour">Hours</SelectItem>
                        <SelectItem value="day">Days</SelectItem>
                        <SelectItem value="week">Weeks</SelectItem>
                        <SelectItem value="month">Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Input
                    type="number"
                    min={1}
                    value={sel.qty}
                    onChange={(e) => setQty(bike.id, Number(e.target.value))}
                    placeholder="Qty"
                  />
                </div>

                {/* Pricing + Action */}
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <div className="text-muted-foreground">Estimated total</div>
                    <div className="text-xl font-semibold text-primary">
                      ₹{priceFor(bike).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setSelections((s) => ({ ...s, [bike.id]: defaultSelection }))}>
                      Reset
                    </Button>
                    <Button onClick={() => handleRentNow(bike)}>Rent Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Rent;