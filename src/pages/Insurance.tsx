import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Insurance = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50 p-6">
      <Card className="w-full max-w-lg text-center bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-primary">
            <Shield className="h-5 w-5" /> Bike Insurance
          </CardTitle>
          <CardDescription>Coming soon</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">We’re working on insurance options. Please check back later.</p>
          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Insurance;