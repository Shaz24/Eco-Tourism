import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, MapPin, Star, TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign } from "lucide-react";

const Admin = () => {
  const stats = [
    {
      title: "Total Bookings",
      value: "1,247",
      change: "+12%",
      icon: Users,
      color: "text-primary"
    },
    {
      title: "Active Guides",
      value: "89",
      change: "+5%",
      icon: MapPin,
      color: "text-cultural"
    },
    {
      title: "Revenue",
      value: "₹2.4L",
      change: "+18%",
      icon: DollarSign,
      color: "text-sunset-gold"
    },
    {
      title: "Avg Rating",
      value: "4.8",
      change: "+0.2",
      icon: Star,
      color: "text-secondary"
    }
  ];

  const pendingVerifications = [
    {
      id: 1,
      type: "guide",
      name: "Rajesh Kumar",
      location: "Jamshedpur",
      submitted: "2 days ago",
      status: "pending"
    },
    {
      id: 2,
      type: "homestay",
      name: "Tribal Village Stay",
      location: "Dumka",
      submitted: "1 day ago",
      status: "under_review"
    },
    {
      id: 3,
      type: "product",
      name: "Santhali Handicraft",
      location: "Pakur",
      submitted: "3 hours ago",
      status: "pending"
    }
  ];

  const recentBookings = [
    {
      id: 1,
      customer: "Priya Sharma",
      service: "Netarhat Tour",
      guide: "Arjun Munda",
      amount: "₹4,500",
      status: "confirmed",
      date: "Dec 25, 2024"
    },
    {
      id: 2,
      customer: "Rajesh Gupta",
      service: "Santhali Homestay",
      guide: "Sunita Soren",
      amount: "₹2,400",
      status: "completed",
      date: "Dec 20, 2024"
    },
    {
      id: 3,
      customer: "Maria Garcia",
      service: "Betla Safari",
      guide: "Vikash Lakra",
      amount: "₹3,600",
      status: "pending",
      date: "Dec 28, 2024"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-primary text-primary-foreground">Confirmed</Badge>;
      case "completed":
        return <Badge className="bg-green-500 text-white">Completed</Badge>;
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      case "under_review":
        return <Badge className="bg-sunset-orange text-white">Under Review</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage Jharkhand Tourism platform operations and monitor performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className={`text-sm ${stat.color}`}>{stat.change} from last month</p>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="verifications">Verifications</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Verifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-sunset-orange" />
                    Pending Verifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingVerifications.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.location} • {item.submitted}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(item.status)}
                          <Button size="sm" variant="outline">Review</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Recent Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p className="font-medium">{booking.service}</p>
                          <p className="text-sm text-muted-foreground">{booking.customer} • {booking.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{booking.amount}</span>
                          {getStatusBadge(booking.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="verifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Verification Management</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Review and approve guide certifications, homestay listings, and product authenticity
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingVerifications.map((item) => (
                    <div key={item.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{item.type}</Badge>
                            <h3 className="font-medium">{item.name}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.location}</p>
                          <p className="text-xs text-muted-foreground">Submitted {item.submitted}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button variant="destructive" size="sm">
                            Reject
                          </Button>
                          <Button variant="default" size="sm">
                            Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Management</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Monitor and manage all platform bookings and transactions
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <h3 className="font-medium">{booking.service}</h3>
                          <p className="text-sm text-muted-foreground">
                            Customer: {booking.customer} | Guide: {booking.guide}
                          </p>
                          <p className="text-xs text-muted-foreground">Date: {booking.date}</p>
                        </div>
                        <div className="text-right space-y-2">
                          <p className="font-bold text-lg">{booking.amount}</p>
                          {getStatusBadge(booking.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Conversion Rate</span>
                      <span className="font-bold">12.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Booking Value</span>
                      <span className="font-bold">₹3,200</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Customer Satisfaction</span>
                      <span className="font-bold">4.8/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Guide Retention Rate</span>
                      <span className="font-bold">94%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Destinations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Netarhat</span>
                      <Badge variant="secondary">245 bookings</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Betla National Park</span>
                      <Badge variant="secondary">189 bookings</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Hundru Falls</span>
                      <Badge variant="secondary">156 bookings</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Tribal Villages</span>
                      <Badge variant="secondary">134 bookings</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;