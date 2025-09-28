import { useState } from "react";
import { 
  Users, 
  Search, 
  Plus, 
  Filter, 
  Clock,
  Calendar,
  Phone,
  Mail,
  Edit,
  MoreHorizontal,
  CheckCircle,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Staff() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  // 🔹 Empty staff data (no hardcoded values)
  const staff: any[] = [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case "on-break":
        return <Badge className="bg-warning text-warning-foreground">On Break</Badge>;
      case "off-duty":
        return <Badge variant="secondary">Off Duty</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getShiftBadge = (shift: string) => {
    switch (shift) {
      case "morning":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Morning</Badge>;
      case "evening":
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Evening</Badge>;
      case "day":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Day</Badge>;
      case "night":
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Night</Badge>;
      default:
        return <Badge variant="outline">{shift}</Badge>;
    }
  };

  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === "all" || member.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const staffStats = {
    total: staff.length,
    active: staff.filter(s => s.status === "active").length,
    onBreak: staff.filter(s => s.status === "on-break").length,
    offDuty: staff.filter(s => s.status === "off-duty").length,
  };

  // 🔹 Empty schedule
  const todaySchedule: any[] = [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Staff Management</h1>
        <p className="text-muted-foreground">
          Manage staff schedules, monitor activities, and assign roles and permissions
        </p>
      </div>

      {/* Staff Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <div>
                <p className="text-2xl font-bold">{staffStats.total}</p>
                <p className="text-xs text-muted-foreground">Total Staff</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-success/20 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">{staffStats.active}</p>
                <p className="text-xs text-muted-foreground">Active Now</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-warning/20 bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              <div>
                <p className="text-2xl font-bold text-warning">{staffStats.onBreak}</p>
                <p className="text-xs text-muted-foreground">On Break</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-300/20 bg-gray-50/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold text-muted-foreground">{staffStats.offDuty}</p>
                <p className="text-xs text-muted-foreground">Off Duty</p>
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
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="Pharmacy">Pharmacy</SelectItem>
              <SelectItem value="Operations">Operations</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Staff Member
          </Button>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule
          </Button>
        </div>
      </div>

      <Tabs defaultValue="staff" className="space-y-4">
        <TabsList>
          <TabsTrigger value="staff">All Staff</TabsTrigger>
          <TabsTrigger value="schedule">Today's Schedule</TabsTrigger>
          <TabsTrigger value="active">Active ({staffStats.active})</TabsTrigger>
        </TabsList>

        {/* All Staff */}
        <TabsContent value="staff" className="space-y-4">
          {filteredStaff.length === 0 ? (
            <p className="text-muted-foreground text-sm">No staff available.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredStaff.map((member) => (
                <Card key={member.id}>
                  <CardHeader>
                    <CardTitle>{member.name}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Schedule */}
        <TabsContent value="schedule" className="space-y-4">
          {todaySchedule.length === 0 ? (
            <p className="text-muted-foreground text-sm">No schedule available for today.</p>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                {todaySchedule.map((schedule, i) => (
                  <div key={i}>{schedule.shift}</div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Active Staff */}
        <TabsContent value="active" className="space-y-4">
          {staffStats.active === 0 ? (
            <p className="text-muted-foreground text-sm">No active staff right now.</p>
          ) : (
            <div>Active staff cards...</div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
