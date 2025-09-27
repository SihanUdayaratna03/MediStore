import { useState } from "react";
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import pharmacyDashboardRef2 from "@/assets/pharmacy-dashboard-ref2.jpg";

export default function Prescriptions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Initially no prescriptions (will come from API later)
  const prescriptions: any[] = [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
      case "approved":
        return <Badge className="bg-success text-success-foreground">Approved</Badge>;
      case "dispensed":
        return <Badge className="bg-primary text-primary-foreground">Dispensed</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge variant="destructive">Urgent</Badge>;
      case "high":
        return <Badge className="bg-alert-low-stock text-white">High</Badge>;
      case "normal":
        return <Badge variant="outline">Normal</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.doctorName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || prescription.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const prescriptionStats = {
    total: prescriptions.length,
    pending: prescriptions.filter(p => p.status === "pending").length,
    approved: prescriptions.filter(p => p.status === "approved").length,
    dispensed: prescriptions.filter(p => p.status === "dispensed").length,
    rejected: prescriptions.filter(p => p.status === "rejected").length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Prescription Management</h1>
        <p className="text-muted-foreground">
          Process prescriptions, verify doctor orders, and manage medicine dispensing
        </p>
      </div>

      {/* Prescription Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <div>
                <p className="text-2xl font-bold">{prescriptionStats.total}</p>
                <p className="text-xs text-muted-foreground">Total Prescriptions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-warning/20 bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              <div>
                <p className="text-2xl font-bold text-warning">{prescriptionStats.pending}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-success/20 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">{prescriptionStats.approved}</p>
                <p className="text-xs text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-primary rounded-full" />
              <div>
                <p className="text-2xl font-bold text-primary">{prescriptionStats.dispensed}</p>
                <p className="text-xs text-muted-foreground">Dispensed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-destructive">{prescriptionStats.rejected}</p>
                <p className="text-xs text-muted-foreground">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search prescriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="dispensed">Dispensed</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Prescription
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>
      </div>

      {/* Prescriptions Content */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Prescriptions</TabsTrigger>
          <TabsTrigger value="pending" className="text-warning">Pending ({prescriptionStats.pending})</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                All Prescriptions ({filteredPrescriptions.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                {filteredPrescriptions.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center p-4">
                    No prescriptions found.
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Prescription ID</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Medicines</TableHead>
                        <TableHead>Amount (LKR)</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPrescriptions.map((prescription) => (
                        <TableRow key={prescription.id} className="hover:bg-muted/30">
                          <TableCell className="font-medium">{prescription.id}</TableCell>
                          <TableCell>{prescription.patientName}</TableCell>
                          <TableCell>{prescription.doctorName}</TableCell>
                          <TableCell>{prescription.issueDate}</TableCell>
                          <TableCell>—</TableCell>
                          <TableCell>0.00</TableCell>
                          <TableCell>{getPriorityBadge(prescription.priority)}</TableCell>
                          <TableCell>{getStatusBadge(prescription.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {prescriptions.filter(p => p.status === "pending").length === 0 ? (
            <p className="text-sm text-muted-foreground text-center p-4">
              No pending prescriptions.
            </p>
          ) : (
            <div className="grid gap-4">
              {/* pending cards will render here when data comes */}
            </div>
          )}
        </TabsContent>

        <TabsContent value="urgent" className="space-y-4">
          {prescriptions.filter(p => p.priority === "urgent").length === 0 ? (
            <p className="text-sm text-muted-foreground text-center p-4">
              No urgent prescriptions.
            </p>
          ) : (
            <div className="grid gap-4">
              {/* urgent cards will render here when data comes */}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Reference Image */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Prescription Management Reference</CardTitle>
          <p className="text-sm text-muted-foreground">
            Professional prescription processing workflow design
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden">
            <img 
              src={pharmacyDashboardRef2} 
              alt="Prescription Management Reference" 
              className="w-full h-48 object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
