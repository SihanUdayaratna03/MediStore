import { 
  DollarSign, 
  Package, 
  Users, 
  TrendingUp,
  AlertTriangle,
  Calendar,
  Clock,
  ShoppingCart,
  Pill,
  FileText,
  Heart
} from "lucide-react";
import { useEffect, useState } from "react";
import { MetricCard } from "@/components/Dashboard/MetricCard";
import { AlertCard } from "@/components/Dashboard/AlertCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import pharmacyDashboardRef1 from "@/assets/pharmacy-dashboard-ref1.jpg";

export default function Dashboard() {
  // Default all values to zero
  const [metrics, setMetrics] = useState<any[]>([
    {
      title: "Today's Sales",
      value: "0",
      description: "0 transactions completed",
      icon: <DollarSign className="h-4 w-4" />,
      trend: { value: 0, isPositive: true },
    },
    {
      title: "Total Medicines",
      value: "0",
      description: "0 in stock, 0 low stock",
      icon: <Package className="h-4 w-4" />,
      trend: { value: 0, isPositive: true },
    },
    {
      title: "Active Staff",
      value: "0",
      description: "0 on duty, 0 off duty",
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Monthly Revenue",
      value: "0",
      description: "Target: 0",
      icon: <TrendingUp className="h-4 w-4" />,
      trend: { value: 0, isPositive: true },
    },
  ]);

  const [alerts, setAlerts] = useState<any[]>([
    {
      title: "Low Stock Alert",
      count: 0,
      description: "Medicines running low",
      icon: <AlertTriangle className="h-5 w-5" />,
      actionText: "View Low Stock",
      severity: "medium" as const,
      items: [],
    },
    {
      title: "Expiry Alert",
      count: 0,
      description: "Medicines expiring soon",
      icon: <Calendar className="h-5 w-5" />,
      actionText: "View Expiring Items",
      severity: "high" as const,
      items: [],
    },
    {
      title: "Pending Prescriptions",
      count: 0,
      description: "Awaiting approval",
      icon: <FileText className="h-5 w-5" />,
      actionText: "Review Prescriptions",
      severity: "low" as const,
      items: [],
    },
  ]);

  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  // Fetch real data from backend later
  useEffect(() => {
    fetch("http://localhost:8080/api/dashboard") // replace with your API endpoint
      .then((res) => res.json())
      .then((data) => {
        setMetrics(data.metrics || []);
        setAlerts(data.alerts || []);
        setRecentActivities(data.recentActivities || []);
      })
      .catch((err) => {
        console.error("Error fetching dashboard data:", err);
      });
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to MediStore Management System - Real-time overview of your operations
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Alerts */}
        <div className="space-y-4 md:col-span-2">
          <h2 className="text-xl font-semibold text-primary">System Alerts</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {alerts.map((alert, index) => (
              <AlertCard
                key={index}
                {...alert}
                onAction={() => console.log(`Action for ${alert.title}`)}
              />
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-primary">Quick Stats</h2>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Pill className="h-4 w-4 text-primary" />
                Stock Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>In Stock</span>
                  <span className="font-medium">0%</span>
                </div>
                <Progress value={0} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Low Stock</span>
                  <span className="font-medium text-warning">0%</span>
                </div>
                <Progress value={0} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Out of Stock</span>
                  <span className="font-medium text-destructive">0%</span>
                </div>
                <Progress value={0} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Database</span>
                  <span className="text-xs font-medium text-muted-foreground">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">API Services</span>
                  <span className="text-xs font-medium text-muted-foreground">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Backup System</span>
                  <span className="text-xs font-medium text-muted-foreground">0</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl text-primary">Recent Activity</CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.length === 0 ? (
              <p className="text-sm text-muted-foreground">0 recent activities</p>
            ) : (
              recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                  <div className="flex-shrink-0">{activity.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Sample Image Reference */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl text-primary">System Interface Reference</CardTitle>
          <p className="text-sm text-muted-foreground">
            Based on modern pharmacy management design patterns
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden">
            <img 
              src={pharmacyDashboardRef1} 
              alt="Pharmacy Management Dashboard Reference" 
              className="w-full h-48 object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
