import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CalendarCheck,
  CheckCircle,
  Clock,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { PageHeader } from "../components/shared/PageHeader";

const attendanceData = [
  {
    name: "Rahul Sharma",
    roll: "CS21001",
    dept: "CS",
    present: 42,
    absent: 3,
    late: 1,
    total: 46,
    pct: 93,
  },
  {
    name: "Priya Patel",
    roll: "EC21002",
    dept: "EC",
    present: 44,
    absent: 1,
    late: 1,
    total: 46,
    pct: 97,
  },
  {
    name: "Arjun Singh",
    roll: "ME22003",
    dept: "ME",
    present: 38,
    absent: 6,
    late: 2,
    total: 46,
    pct: 85,
  },
  {
    name: "Ananya Iyer",
    roll: "CS20004",
    dept: "CS",
    present: 46,
    absent: 0,
    late: 0,
    total: 46,
    pct: 100,
  },
  {
    name: "Vikram Reddy",
    roll: "CE22005",
    dept: "CE",
    present: 29,
    absent: 14,
    late: 3,
    total: 46,
    pct: 65,
  },
  {
    name: "Nisha Kapoor",
    roll: "CS23006",
    dept: "CS",
    present: 40,
    absent: 4,
    late: 2,
    total: 46,
    pct: 89,
  },
  {
    name: "Rohan Verma",
    roll: "EC20007",
    dept: "EC",
    present: 43,
    absent: 2,
    late: 1,
    total: 46,
    pct: 95,
  },
  {
    name: "Deepika Nair",
    roll: "ME23008",
    dept: "ME",
    present: 36,
    absent: 8,
    late: 2,
    total: 46,
    pct: 80,
  },
];

const today = [
  {
    time: "09:00",
    course: "Data Structures (CS301)",
    present: 55,
    absent: 8,
    late: 2,
  },
  {
    time: "10:30",
    course: "Machine Learning (CS401)",
    present: 43,
    absent: 2,
    late: 0,
  },
  {
    time: "12:00",
    course: "VLSI Design (EC301)",
    present: 34,
    absent: 4,
    late: 1,
  },
  {
    time: "14:00",
    course: "Advanced Calculus (MA201)",
    present: 68,
    absent: 10,
    late: 2,
  },
  {
    time: "15:30",
    course: "Quantum Mechanics (PH101)",
    present: 51,
    absent: 4,
    late: 3,
  },
];

function PctBadge({ pct }) {
  const color =
    pct >= 90
      ? "text-green-500"
      : pct >= 75
        ? "text-primary"
        : pct >= 60
          ? "text-orange-500"
          : "text-red-500";
  return <span className={`font-bold text-sm ${color}`}>{pct}%</span>;
}

export function AttendancePage() {
  return (
    <div className="page-enter">
      <PageHeader
        icon={CalendarCheck}
        title="Attendance"
        description="Track and manage student attendance records"
        actionLabel="Mark Attendance"
        variant="teal"
      />

      <Tabs defaultValue="students">
        <TabsList className="mb-6">
          <TabsTrigger value="students">Student Records</TabsTrigger>
          <TabsTrigger value="today">Today&apos;s Classes</TabsTrigger>
        </TabsList>

        <TabsContent value="students">
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card-dark">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="text-muted-foreground font-semibold">
                    Student
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">
                    Present
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">
                    Absent
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden md:table-cell">
                    Late
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold">
                    Attendance %
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden lg:table-cell">
                    Progress
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceData.map((s) => {
                  const initials = s.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <TableRow
                      key={s.roll}
                      className="border-border hover:bg-accent/50"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="grad-teal text-white text-xs font-bold">
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm text-foreground">
                              {s.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {s.roll}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <span className="flex items-center gap-1 text-sm text-green-500 font-medium">
                          <CheckCircle className="w-3.5 h-3.5" /> {s.present}
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <span className="flex items-center gap-1 text-sm text-red-500 font-medium">
                          <XCircle className="w-3.5 h-3.5" /> {s.absent}
                        </span>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <span className="flex items-center gap-1 text-sm text-orange-500 font-medium">
                          <Clock className="w-3.5 h-3.5" /> {s.late}
                        </span>
                      </TableCell>
                      <TableCell>
                        <PctBadge pct={s.pct} />
                      </TableCell>
                      <TableCell className="hidden lg:table-cell w-32">
                        <Progress value={s.pct} className="h-2" />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="today">
          <div className="space-y-3">
            {today.map((cls) => {
              const totalStudents = cls.present + cls.absent + cls.late;
              const pct = Math.round((cls.present / totalStudents) * 100);
              return (
                <div
                  key={cls.time}
                  className="rounded-xl border border-border bg-card p-5 shadow-card-dark hover:border-primary/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs font-mono">
                          {cls.time}
                        </Badge>
                        <h3 className="font-semibold text-foreground text-sm">
                          {cls.course}
                        </h3>
                      </div>
                      <div className="flex gap-4 text-xs mt-2">
                        <span className="flex items-center gap-1 text-green-500">
                          <CheckCircle className="w-3.5 h-3.5" /> {cls.present}{" "}
                          present
                        </span>
                        <span className="flex items-center gap-1 text-red-500">
                          <XCircle className="w-3.5 h-3.5" /> {cls.absent}{" "}
                          absent
                        </span>
                        <span className="flex items-center gap-1 text-orange-500">
                          <Clock className="w-3.5 h-3.5" /> {cls.late} late
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 min-w-[120px]">
                      <Progress value={pct} className="h-2 flex-1" />
                      <PctBadge pct={pct} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
