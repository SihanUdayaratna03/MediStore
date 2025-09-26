import { useState } from "react";
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  User, 
  Calendar,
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

  // Sample prescription data
  const prescriptions = [
    {
      id: "PX001",
      patientName: "Kamal Silva",
      patientId: "PT001",
      doctorName: "Dr. Nimal Fernando",
      doctorId: "DOC001",
      issueDate: "2024-09-24",
      status: "pending",
      medicines: [
        { name: "Amoxicillin 500mg", quantity: 21, instructions: "1 tablet 3 times daily for 7 days" },
        { name: "Paracetamol 500mg", quantity: 20, instructions: "1-2 tablets every 6 hours as needed" }
      ],
      totalAmount: 265.50,
      priority: "normal",
    },
    {
      id: "PX002",
      patientName: "Sita Perera",
      patientId: "PT002",
      doctorName: "Dr. Kamani Rajapaksa",
      doctorId: "DOC002",
      issueDate: "2024-09-24",
      status: "approved",
      medicines: [
        { name: "Aspirin 100mg", quantity: 30, instructions: "1 tablet daily after meals" },
        { name: "Atorvastatin 20mg", quantity: 30, instructions: "1 tablet at bedtime" }
      ],
      totalAmount: 156.25,
      priority: "high",
    },
    {
      id: "PX003",
      patientName: "Ruwan Jayasinghe",
      patientId: "PT003",
      doctorName: "Dr. Priyantha Silva",
      doctorId: "DOC003",
      issueDate: "2024-09-23",
      status: "dispensed",
      medicines: [
        { name: "Insulin Glargine", quantity: 1, instructions: "10 units subcutaneous injection daily" },
        { name: "Metformin 500mg", quantity: 60, instructions: "1 tablet twice daily with meals" }
      ],
      totalAmount: 2450.00,
      priority: "urgent",
    },
    {
      id: "PX004",
      patientName: "Mala Wickramasinghe",
      patientId: "PT004",
      doctorName: "Dr. Nimal Fernando",
      doctorId: "DOC001",
      issueDate: "2024-09-23",
      status: "rejected",
      medicines: [
        { name: "Codeine 30mg", quantity: 20, instructions: "1 tablet every 4 hours as needed" }
      ],
      totalAmount: 180.00,
      priority: "normal",
      rejectionReason: "Controlled substance - additional authorization required",
    },
  ];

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
    const matchesSearch = prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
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
                        <TableCell>
                          <div>
                            <p className="font-medium">{prescription.patientName}</p>
                            <p className="text-xs text-muted-foreground">ID: {prescription.patientId}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{prescription.doctorName}</p>
                            <p className="text-xs text-muted-foreground">ID: {prescription.doctorId}</p>
                          </div>
                        </TableCell>
                        <TableCell>{prescription.issueDate}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{prescription.medicines.length} items</p>
                            <p className="text-xs text-muted-foreground">{prescription.medicines[0]?.name}</p>
                          </div>
                        </TableCell>
                        <TableCell>{prescription.totalAmount.toFixed(2)}</TableCell>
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
                            {prescription.status === "pending" && (
                              <>
                                <Button variant="ghost" size="icon" className="text-success hover:text-success">
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {prescriptions.filter(p => p.status === "pending").map((prescription) => (
              <Card key={prescription.id} className="border-warning/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-warning" />
                        {prescription.id} - {prescription.patientName}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Doctor: {prescription.doctorName} • Date: {prescription.issueDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(prescription.priority)}
                      {getStatusBadge(prescription.status)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium mb-2">Prescribed Medicines:</h4>
                      <div className="space-y-2">
                        {prescription.medicines.map((medicine, index) => (
                          <div key={index} className="flex justify-between items-start p-2 bg-muted/30 rounded">
                            <div>
                              <p className="font-medium">{medicine.name}</p>
                              <p className="text-sm text-muted-foreground">{medicine.instructions}</p>
                            </div>
                            <p className="text-sm font-medium">Qty: {medicine.quantity}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <p className="font-semibold">Total Amount: LKR {prescription.totalAmount.toFixed(2)}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Review
                        </Button>
                        <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                        <Button variant="destructive" size="sm">
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="urgent" className="space-y-4">
          <div className="grid gap-4">
            {prescriptions.filter(p => p.priority === "urgent").map((prescription) => (
              <Card key={prescription.id} className="border-destructive/30 animate-pulse-glow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-destructive">
                        <Badge variant="destructive">URGENT</Badge>
                        {prescription.id} - {prescription.patientName}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Doctor: {prescription.doctorName} • Date: {prescription.issueDate}
                      </p>
                    </div>
                    {getStatusBadge(prescription.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium mb-2">Prescribed Medicines:</h4>
                      <div className="space-y-2">
                        {prescription.medicines.map((medicine, index) => (
                          <div key={index} className="flex justify-between items-start p-2 bg-destructive/10 rounded border border-destructive/20">
                            <div>
                              <p className="font-medium">{medicine.name}</p>
                              <p className="text-sm text-muted-foreground">{medicine.instructions}</p>
                            </div>
                            <p className="text-sm font-medium">Qty: {medicine.quantity}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <p className="font-semibold">Total Amount: LKR {prescription.totalAmount.toFixed(2)}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Process Immediately
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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