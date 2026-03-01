import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Filter, Plus, Search, Users } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";

const students = [
  {
    id: 1,
    roll: "CS21001",
    name: "Rahul Sharma",
    dept: "Computer Science",
    year: 3,
    phone: "9876543210",
    status: "Active",
    gpa: "8.7",
  },
  {
    id: 2,
    roll: "EC21002",
    name: "Priya Patel",
    dept: "Electronics",
    year: 2,
    phone: "9876543211",
    status: "Active",
    gpa: "9.1",
  },
  {
    id: 3,
    roll: "ME22003",
    name: "Arjun Singh",
    dept: "Mechanical",
    year: 2,
    phone: "9876543212",
    status: "Active",
    gpa: "7.8",
  },
  {
    id: 4,
    roll: "CS20004",
    name: "Ananya Iyer",
    dept: "Computer Science",
    year: 4,
    phone: "9876543213",
    status: "Active",
    gpa: "9.4",
  },
  {
    id: 5,
    roll: "CE22005",
    name: "Vikram Reddy",
    dept: "Civil Engineering",
    year: 2,
    phone: "9876543214",
    status: "Inactive",
    gpa: "6.5",
  },
  {
    id: 6,
    roll: "CS23006",
    name: "Nisha Kapoor",
    dept: "Computer Science",
    year: 1,
    phone: "9876543215",
    status: "Active",
    gpa: "8.2",
  },
  {
    id: 7,
    roll: "EC20007",
    name: "Rohan Verma",
    dept: "Electronics",
    year: 4,
    phone: "9876543216",
    status: "Active",
    gpa: "8.9",
  },
  {
    id: 8,
    roll: "ME23008",
    name: "Deepika Nair",
    dept: "Mechanical",
    year: 1,
    phone: "9876543217",
    status: "Active",
    gpa: "7.6",
  },
  {
    id: 9,
    roll: "CS22009",
    name: "Aditya Kumar",
    dept: "Computer Science",
    year: 2,
    phone: "9876543218",
    status: "Active",
    gpa: "8.0",
  },
  {
    id: 10,
    roll: "EC23010",
    name: "Sneha Pillai",
    dept: "Electronics",
    year: 1,
    phone: "9876543219",
    status: "Inactive",
    gpa: "7.2",
  },
];

const deptColors = {
  "Computer Science": "grad-blue",
  Electronics: "grad-teal",
  Mechanical: "grad-orange",
  "Civil Engineering": "grad-green",
};

export function StudentsPage() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-enter">
      <PageHeader
        icon={Users}
        title="Students"
        description={`${students.length} total students enrolled`}
        actionLabel="Add Student"
        onAction={() => setOpen(true)}
        variant="blue"
      />

      {/* Search + filter bar */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search students…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card-dark">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground font-semibold">
                Student
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold">
                Roll No.
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden md:table-cell">
                Department
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">
                Year
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden lg:table-cell">
                GPA
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((s) => {
              const initials = s.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              return (
                <TableRow
                  key={s.id}
                  className="border-border hover:bg-accent/50 cursor-pointer"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback
                          className={`${deptColors[s.dept] || "grad-blue"} text-white text-xs font-bold`}
                        >
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm text-foreground">
                        {s.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground font-mono">
                    {s.roll}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className="text-sm text-foreground">{s.dept}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className="text-xs">
                      Year {s.year}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span
                      className={`text-sm font-semibold ${Number.parseFloat(s.gpa) >= 9 ? "text-green-500" : Number.parseFloat(s.gpa) >= 8 ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {s.gpa}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`text-xs border-0 ${
                        s.status === "Active"
                          ? "bg-green-500/15 text-green-600 dark:text-green-400"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {s.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No students found matching your search.</p>
          </div>
        )}
      </div>

      {/* Add Student dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Add New Student</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {["Full Name", "Roll Number", "Department", "Year", "Phone"].map(
              (f) => (
                <div key={f} className="space-y-1.5">
                  <Label>{f}</Label>
                  <Input placeholder={`Enter ${f.toLowerCase()}`} />
                </div>
              ),
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              className="grad-teal border-0 text-white hover:opacity-90"
              onClick={() => setOpen(false)}
            >
              Add Student
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
