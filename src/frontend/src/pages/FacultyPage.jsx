import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Mail, Phone, Plus, Search, UserCheck } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";

const faculty = [
  {
    id: 1,
    name: "Dr. Priya Nair",
    dept: "Computer Science",
    designation: "Professor",
    subjects: ["Data Structures", "Algorithms"],
    phone: "9811001001",
    email: "priya@college.edu",
    status: true,
    exp: "12 yrs",
  },
  {
    id: 2,
    name: "Prof. Kiran Kumar",
    dept: "Mathematics",
    designation: "Associate Professor",
    subjects: ["Calculus", "Linear Algebra"],
    phone: "9811001002",
    email: "kiran@college.edu",
    status: true,
    exp: "8 yrs",
  },
  {
    id: 3,
    name: "Dr. Suresh Menon",
    dept: "Electronics",
    designation: "Professor",
    subjects: ["VLSI", "Signal Processing"],
    phone: "9811001003",
    email: "suresh@college.edu",
    status: true,
    exp: "15 yrs",
  },
  {
    id: 4,
    name: "Ms. Anita Sharma",
    dept: "English",
    designation: "Assistant Professor",
    subjects: ["Technical Writing", "Communication"],
    phone: "9811001004",
    email: "anita@college.edu",
    status: false,
    exp: "3 yrs",
  },
  {
    id: 5,
    name: "Dr. Rajesh Iyer",
    dept: "Physics",
    designation: "Professor",
    subjects: ["Quantum Mechanics", "Thermodynamics"],
    phone: "9811001005",
    email: "rajesh@college.edu",
    status: true,
    exp: "18 yrs",
  },
  {
    id: 6,
    name: "Prof. Meena Pillai",
    dept: "Computer Science",
    designation: "Associate Professor",
    subjects: ["OS", "Computer Networks"],
    phone: "9811001006",
    email: "meena@college.edu",
    status: true,
    exp: "10 yrs",
  },
  {
    id: 7,
    name: "Dr. Vinod Patel",
    dept: "Mechanical",
    designation: "Professor",
    subjects: ["Thermodynamics", "Fluid Mechanics"],
    phone: "9811001007",
    email: "vinod@college.edu",
    status: true,
    exp: "14 yrs",
  },
];

const deptGrad = {
  "Computer Science": "grad-blue",
  Mathematics: "grad-teal",
  Electronics: "grad-purple",
  English: "grad-orange",
  Physics: "grad-green",
  Mechanical: "grad-orange",
};

const desigColor = {
  Professor: "text-primary",
  "Associate Professor": "text-purple-500",
  "Assistant Professor": "text-muted-foreground",
};

export function FacultyPage() {
  const [search, setSearch] = useState("");

  const filtered = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.dept.toLowerCase().includes(search.toLowerCase()) ||
      f.designation.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-enter">
      <PageHeader
        icon={UserCheck}
        title="Faculty"
        description={`${faculty.length} faculty members`}
        actionLabel="Add Faculty"
        variant="green"
      />

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search faculty…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card-dark">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground font-semibold">
                Faculty Member
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden md:table-cell">
                Department
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">
                Designation
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden lg:table-cell">
                Subjects
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden xl:table-cell">
                Experience
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((f) => {
              const initials = f.name
                .replace("Dr. ", "")
                .replace("Prof. ", "")
                .replace("Ms. ", "")
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              return (
                <TableRow
                  key={f.id}
                  className="border-border hover:bg-accent/50 cursor-pointer"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback
                          className={`${deptGrad[f.dept] || "grad-green"} text-white text-xs font-bold`}
                        >
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {f.name}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Mail className="w-3 h-3" />
                          {f.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-foreground">
                    {f.dept}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span
                      className={`text-sm font-medium ${desigColor[f.designation] || "text-foreground"}`}
                    >
                      {f.designation}
                    </span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {f.subjects.slice(0, 2).map((s) => (
                        <Badge
                          key={s}
                          variant="secondary"
                          className="text-[10px] h-5 px-1.5"
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell text-sm text-muted-foreground">
                    {f.exp}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`text-xs border-0 ${
                        f.status
                          ? "bg-green-500/15 text-green-600 dark:text-green-400"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {f.status ? "Active" : "On Leave"}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
