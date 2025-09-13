import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Bike, 
  Users, 
  Package, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Star,
  MapPin,
  Calendar,
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  Clock,
  Phone
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "Successfully logged out from admin panel",
    });
    navigate("/");
  };

  // Mock data
  const stats = {
    totalBikes: 487,
    totalUsers: 5234,
    totalOrders: 892,
    revenue: 125000,
    activeBikes: 356,
    pendingOrders: 23
  };

  const recentOrders = [
    { id: "ORD001", user: "Selvamani", bike: "Honda CB350", type: "Purchase", status: "pending", amount: 2500 },
    { id: "ORD002", user: "Munish", bike: "Bajaj Pulsar", type: "Rental", status: "confirmed", amount: 150 },
    { id: "ORD003", user: "Suriyalingam", bike: "TVS Apache", type: "Purchase", status: "delivered", amount: 1800 },
    { id: "ORD004", user: "Nivetha", bike: "Honda Activa", type: "Rental", status: "pending", amount: 80 },
  ];

  const bikes = [
    { id: 1, name: "Honda CB350", brand: "Honda", price: 2500, type: "New", status: "available", views: 245 },
    { id: 2, name: "Bajaj Pulsar NS200", brand: "Bajaj", price: 1800, type: "New", status: "available", views: 189 },
    { id: 3, name: "TVS Apache RTR", brand: "TVS", price: 1600, type: "New", status: "rented", views: 156 },
    { id: 4, name: "Honda Activa 6G", brand: "Honda", price: 900, type: "New", status: "available", views: 278 },
  ];

  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", joined: "2024-01-15", orders: 3, status: "active" },
    { id: 2, name: "Sarah Smith", email: "sarah@example.com", joined: "2024-02-20", orders: 1, status: "active" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", joined: "2024-03-10", orders: 5, status: "active" },
    { id: 4, name: "Emma Wilson", email: "emma@example.com", joined: "2024-03-25", orders: 2, status: "inactive" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-500";
      case "confirmed": return "bg-blue-500";
      case "delivered": return "bg-green-500";
      case "available": return "bg-green-500";
      case "rented": return "bg-orange-500";
      case "active": return "bg-green-500";
      case "inactive": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-primary rounded-lg">
                <Bike className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">BikeHub Admin</h1>
                <p className="text-sm text-muted-foreground">Management Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <CheckCircle className="h-3 w-3 mr-1" />
                System Healthy
              </Badge>
              <Button className="bg-black hover:bg-black/90 text-white border-0" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-fit">
              <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="bikes" className="flex items-center space-x-2">
                <Bike className="h-4 w-4" />
                <span className="hidden sm:inline">Bikes</span>
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Orders</span>
              </TabsTrigger>
              <TabsTrigger value="users" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Users</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-2">Dashboard Overview</h2>
                <p className="text-muted-foreground">Monitor your bike rental and sales business</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100">Total Bikes</p>
                        <p className="text-3xl font-bold">{stats.totalBikes}</p>
                      </div>
                      <Bike className="h-12 w-12 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100">Total Users</p>
                        <p className="text-3xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                      </div>
                      <Users className="h-12 w-12 text-green-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100">Total Orders</p>
                        <p className="text-3xl font-bold">{stats.totalOrders}</p>
                      </div>
                      <ShoppingCart className="h-12 w-12 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100">Revenue</p>
                        <p className="text-3xl font-bold">${stats.revenue.toLocaleString()}</p>
                      </div>
                      <DollarSign className="h-12 w-12 text-orange-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Recent Orders</span>
                  </CardTitle>
                  <CardDescription>Latest customer orders and requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)}`}></div>
                          <div>
                            <p className="font-medium">{order.user}</p>
                            <p className="text-sm text-muted-foreground">{order.bike} • {order.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${order.amount}</p>
                          <Badge variant="outline" className="capitalize">
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Bikes Tab */}
            <TabsContent value="bikes" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-primary">Bike Management</h2>
                  <p className="text-muted-foreground">Manage your bike inventory</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Bike
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Bike Inventory</CardTitle>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                        <Input placeholder="Search bikes..." className="pl-10 w-64" />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bikes.map((bike) => (
                      <div key={bike.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                            <Bike className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="font-medium">{bike.name}</h3>
                            <p className="text-sm text-muted-foreground">{bike.brand} • {bike.type}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Eye className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{bike.views} views</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-medium">${bike.price}</p>
                            <Badge variant="outline" className={`capitalize ${getStatusColor(bike.status)} text-white border-0`}>
                              {bike.status}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-primary">Order Management</h2>
                <p className="text-muted-foreground">Track and manage customer orders</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <p className="text-sm font-medium">Pending Orders</p>
                    </div>
                    <p className="text-2xl font-bold mt-2">{stats.pendingOrders}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <p className="text-sm font-medium">Confirmed</p>
                    </div>
                    <p className="text-2xl font-bold mt-2">156</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-sm font-medium">Delivered</p>
                    </div>
                    <p className="text-2xl font-bold mt-2">713</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>All Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)}`}></div>
                          <div>
                            <p className="font-medium">{order.id}</p>
                            <p className="text-sm text-muted-foreground">{order.user} • {order.bike}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge variant="outline" className="capitalize">
                            {order.type}
                          </Badge>
                          <p className="font-medium">${order.amount}</p>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Phone className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-primary">User Management</h2>
                <p className="text-muted-foreground">Monitor and manage user accounts</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Registered Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-white font-medium">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-sm">Joined: {user.joined}</p>
                            <p className="text-sm text-muted-foreground">{user.orders} orders</p>
                          </div>
                          <Badge variant="outline" className={`capitalize ${getStatusColor(user.status)} text-white border-0`}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-primary">System Settings</h2>
                <p className="text-muted-foreground">Configure your application settings</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Basic application configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="app-name">Application Name</Label>
                      <Input id="app-name" defaultValue="BikeHub" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="support-email">Support Email</Label>
                      <Input id="support-email" defaultValue="support@bikehub.com" />
                    </div>
                    <Button>Save Changes</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Business Settings</CardTitle>
                    <CardDescription>Business and pricing configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                      <Input id="tax-rate" defaultValue="8.5" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Input id="currency" defaultValue="USD" />
                    </div>
                    <Button>Save Changes</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Admin;