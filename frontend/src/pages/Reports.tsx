import { useEffect, useState } from "react";
import { 
  BarChart3, 
  Download, 
  Calendar,
  TrendingUp,
  DollarSign,
  Package,
  FileText,
  Filter,
  Eye,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Reports() {
  const [dateRange, setDateRange] = useState("last-30-days");
  const [reportType, setReportType] = useState("all");

  // ✅ Empty state placeholders (no real values)
  const [availableReports, setAvailableReports] = useState<any[]>([]);
  const [quickReports, setQuickReports] = useState<any[]>([]);

  // Example future backend fetch
  useEffect(() => {
    // fetch("/api/reports")
    //   .then(res => res.json())
    //   .then(data => {
    //     setAvailableReports(data.reports || []);
    //     setQuickReports(data.quickReports || []);
    //   })
    //   .catch(err => console.error("Error fetching reports:", err));
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ready":
        return <Badge className="bg-success text-success-foreground">Ready</Badge>;
      case "processing":
        return <Badge className="bg-warning text-warning-foreground">Processing</Badge>;
      case "error":
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">--</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "sales":
        return <DollarSign className="h-4 w-4 text-success" />;
      case "inventory":
        return <Package className="h-4 w-4 text-secondary" />;
      case "prescriptions":
        return <FileText className="h-4 w-4 text-primary" />;
      case "staff":
        return <TrendingUp className="h-4 w-4 text-warning" />;
      case "financial":
        return <BarChart3 className="h-4 w-4 text-destructive" />;
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />;
    }
  };

  // ✅ With empty arrays, stats are all 0
  const reportStats = {
    total: availableReports.length,
    ready: availableReports.filter(r => r.status === "ready").length,
    processing: availableReports.filter(r => r.status === "processing").length,
    thisMonth: availableReports.filter(r => r.generatedDate?.includes("2024-09")).length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Generate, view, and export comprehensive business reports
        </p>
      </div>

      {/* Report Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <div>
                <p className="text-2xl font-bold">{reportStats.total}</p>
                <p className="text-xs text-muted-foreground">Total Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-success/20 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-success rounded-full" />
              <div>
                <p className="text-2xl font-bold text-success">{reportStats.ready}</p>
                <p className="text-xs text-muted-foreground">Ready for Download</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-warning/20 bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-warning rounded-full animate-pulse" />
              <div>
                <p className="text-2xl font-bold text-warning">{reportStats.processing}</p>
                <p className="text-xs text-muted-foreground">Processing</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <div>
                <p className="text-2xl font-bold text-primary">{reportStats.thisMonth}</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList>
          <TabsTrigger value="reports">All Reports</TabsTrigger>
          <TabsTrigger value="quick">Quick Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>

        {/* All Reports */}
        <TabsContent value="reports" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="sales">Sales Reports</SelectItem>
                  <SelectItem value="inventory">Inventory Reports</SelectItem>
                  <SelectItem value="prescriptions">Prescription Reports</SelectItem>
                  <SelectItem value="staff">Staff Reports</SelectItem>
                  <SelectItem value="financial">Financial Reports</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-full sm:w-48">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select date range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="this-quarter">This Quarter</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>

          {/* Reports Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableReports.length === 0 ? (
              <p className="text-sm text-muted-foreground col-span-3">
                No reports available
              </p>
            ) : (
              availableReports.map((report) => (
                <Card key={report.id}>
                  {/* Your rendering stays same */}
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Quick Reports */}
        <TabsContent value="quick" className="space-y-4">
          {quickReports.length === 0 ? (
            <p className="text-sm text-muted-foreground">No quick reports available</p>
          ) : (
            <Card>
              {/* Render quick reports here */}
            </Card>
          )}
        </TabsContent>

        {/* Scheduled Reports */}
        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <p className="text-sm text-muted-foreground">
                Automatically generated reports delivered on schedule
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">No scheduled reports</p>
              <div className="pt-4 border-t">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule New Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
