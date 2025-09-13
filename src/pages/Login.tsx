import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Bike, Shield, Users, Wrench, Star, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userLoginData, setUserLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({ username: "", email: "", password: "" });
  const [showRegister, setShowRegister] = useState(false);
  const [adminLoginData, setAdminLoginData] = useState({ email: "", password: "" });

  const handleUserLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userLoginData), // { username, password }
      });
      if (!res.ok) throw new Error((await res.json()).message || "Login failed");
      const { token, user } = await res.json();
      localStorage.setItem("token", token);
      toast({ title: "Login Successful!", description: `Welcome ${user.username}` });
      navigate("/dashboard");
    } catch (err: any) {
      toast({ title: "Login Failed", description: err.message, variant: "destructive" });
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Keep admin mock for now (no admin endpoint in backend)
    if (adminLoginData.email && adminLoginData.password) {
      toast({ title: "Admin Login Successful!", description: "Welcome to the Admin Panel" });
      navigate("/admin");
    } else {
      toast({ title: "Login Failed", description: "Please enter valid admin credentials", variant: "destructive" });
    }
  };

  const features = [
    { icon: Bike, title: "Premium Bikes", description: "Latest models from top brands" },
    { icon: Wrench, title: "24/7 Service", description: "Emergency roadside assistance" },
    { icon: Users, title: "Community", description: "Connect with bike enthusiasts" },
    { icon: Star, title: "Top Rated", description: "5-star customer satisfaction" },
  ];

  return (
    <div className="relative min-h-screen text-foreground">
      <div className="absolute inset-0 -z-10 gradient-hero" aria-hidden="true"></div>
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true"></div>
      {/* Header */}
      <header className="relative z-10 p-6 bg-primary">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Bike className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">BikeHub</h1>
              <p className="text-white/80 text-sm">Premium Bike Experience</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            <MapPin className="h-4 w-4 mr-1" />
            OOTY
          </Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Side - Features & Branding */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                Welcome to All
                <span className="bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent block">
                  BikeHub
                </span>
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Your premium destination for buying, renting, and servicing bikes
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <feature.icon className="h-8 w-8 text-accent mb-2" />
                  <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-white/70 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-white/70 text-sm">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-white/70 text-sm">Premium Bikes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-white/70 text-sm">Service Centers</div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Forms */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm border-white/50 shadow-2xl">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-primary">Sign In</CardTitle>
                <CardDescription>Choose your account type to continue</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Toggle register form */}
                {showRegister ? (
                  <div className="space-y-4">
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          const res = await fetch("/api/auth/register", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(registerData), // { username, email, password }
                          });
                          if (!res.ok) throw new Error((await res.json()).message || "Registration failed");
                          toast({ title: "Registered!", description: "You can now sign in." });
                          setShowRegister(false);
                        } catch (err: any) {
                          toast({ title: "Registration Failed", description: err.message, variant: "destructive" });
                        }
                      }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="reg-username">Username</Label>
                        <Input id="reg-username" value={registerData.username} onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-email">Email</Label>
                        <Input id="reg-email" type="email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-password">Password</Label>
                        <Input id="reg-password" type="password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} />
                      </div>
                      <div className="flex gap-2">
                        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">Create account</Button>
                        <Button type="button" variant="outline" className="flex-1" onClick={() => setShowRegister(false)}>Back to sign in</Button>
                      </div>
                    </form>
                  </div>
                ) : (
                <Tabs defaultValue="user" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="user" className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>User</span>
                    </TabsTrigger>
                    <TabsTrigger value="admin" className="flex items-center space-x-2">
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* User Login */}
                  <TabsContent value="user">
                    <form onSubmit={handleUserLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="user-username">Username</Label>
                        <Input
                          id="user-username"
                          type="text"
                          placeholder="Enter your username"
                          value={userLoginData.username}
                          onChange={(e) =>
                            setUserLoginData({ ...userLoginData, username: e.target.value })
                          }
                          className="focus-visible:ring-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user-password">Password</Label>
                        <Input
                          id="user-password"
                          type="password"
                          placeholder="Enter your password"
                          value={userLoginData.password}
                          onChange={(e) =>
                            setUserLoginData({ ...userLoginData, password: e.target.value })
                          }
                          className="focus-visible:ring-primary"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Sign In as User
                      </Button>
                      <div className="text-center space-y-2">
                        
                        <p className="text-xs text-muted-foreground">
                          Don't have an account?{" "}
                          <button type="button" onClick={() => setShowRegister(true)} className="text-primary hover:underline">Sign up</button>
                        </p>
                      </div>
                    </form>
                  </TabsContent>

                  {/* Admin Login */}
                  <TabsContent value="admin">
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="admin-email">Admin Email</Label>
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="Enter admin email"
                          value={adminLoginData.email}
                          onChange={(e) =>
                            setAdminLoginData({ ...adminLoginData, email: e.target.value })
                          }
                          className="focus-visible:ring-destructive"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-password">Admin Password</Label>
                        <Input
                          id="admin-password"
                          type="password"
                          placeholder="Enter admin password"
                          value={adminLoginData.password}
                          onChange={(e) =>
                            setAdminLoginData({ ...adminLoginData, password: e.target.value })
                          }
                          className="focus-visible:ring-destructive"
                        />
                      </div>
                      <Button
                        type="submit"
                        variant="destructive"
                        className="w-full bg-destructive hover:bg-destructive/90"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Sign In as Admin
                      </Button>

                    </form>
                  </TabsContent>
                </Tabs>
              )}
            </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      </div>
    </div>
  );
};

export default Login;