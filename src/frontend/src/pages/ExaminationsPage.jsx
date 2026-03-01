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
import { Calendar, Clock, FileText, MapPin, Trophy } from "lucide-react";
import { PageHeader } from "../components/shared/PageHeader";

const exams = [
  {
    subject: "Data Structures & Algorithms",
    code: "CS301",
    date: "Mar 5, 2026",
    time: "09:00 AM",
    venue: "Hall A-201",
    duration: "3 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
  {
    subject: "Machine Learning",
    code: "CS401",
    date: "Mar 6, 2026",
    time: "02:00 PM",
    venue: "Hall B-105",
    duration: "3 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
  {
    subject: "VLSI Design",
    code: "EC301",
    date: "Mar 7, 2026",
    time: "10:00 AM",
    venue: "Hall C-303",
    duration: "2 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
  {
    subject: "Advanced Calculus",
    code: "MA201",
    date: "Mar 8, 2026",
    time: "09:00 AM",
    venue: "Hall A-101",
    duration: "3 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
  {
    subject: "Database Management Systems",
    code: "CS201",
    date: "Mar 10, 2026",
    time: "02:00 PM",
    venue: "Hall B-201",
    duration: "3 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
  {
    subject: "Quantum Mechanics",
    code: "PH101",
    date: "Mar 12, 2026",
    time: "11:00 AM",
    venue: "Hall D-104",
    duration: "2 hrs",
    type: "Mid-Sem",
    status: "Upcoming",
  },
];

const results = [
  {
    name: "Ananya Iyer",
    roll: "CS20004",
    subject: "Operating Systems",
    marks: 92,
    total: 100,
    grade: "O",
    rank: 1,
  },
  {
    name: "Priya Patel",
    roll: "EC21002",
    subject: "Signal Processing",
    marks: 87,
    total: 100,
    grade: "A+",
    rank: 3,
  },
  {
    name: "Rahul Sharma",
    roll: "CS21001",
    subject: "Data Structures",
    marks: 83,
    total: 100,
    grade: "A",
    rank: 5,
  },
  {
    name: "Rohan Verma",
    roll: "EC20007",
    subject: "Microprocessors",
    marks: 79,
    total: 100,
    grade: "A",
    rank: 7,
  },
  {
    name: "Nisha Kapoor",
    roll: "CS23006",
    subject: "Computer Networks",
    marks: 74,
    total: 100,
    grade: "B+",
    rank: 10,
  },
  {
    name: "Arjun Singh",
    roll: "ME22003",
    subject: "Thermodynamics",
    marks: 68,
    total: 100,
    grade: "B",
    rank: 14,
  },
  {
    name: "Deepika Nair",
    roll: "ME23008",
    subject: "Fluid Mechanics",
    marks: 61,
    total: 100,
    grade: "C+",
    rank: 20,
  },
  {
    name: "Vikram Reddy",
    roll: "CE22005",
    subject: "Structural Analysis",
    marks: 54,
    total: 100,
    grade: "C",
    rank: 28,
  },
];

const gradeColor = {
  O: "text-green-500",
  "A+": "text-green-500",
  A: "text-primary",
  "B+": "text-yellow-500",
  B: "text-yellow-600",
  "C+": "text-orange-500",
  C: "text-red-500",
};

export function ExaminationsPage() {
  return (
    <div className="page-enter">
      <PageHeader
        icon={FileText}
        title="Examinations"
        description="Exam schedules, results, and academic records"
        actionLabel="Schedule Exam"
        variant="blue"
      />

      <Tabs defaultValue="schedule">
        <TabsList className="mb-6">
          <TabsTrigger value="schedule">Upcoming Exams</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <div className="space-y-3">
            {exams.map((ex) => (
              <div
                key={ex.code}
                className="rounded-xl border border-border bg-card p-5 shadow-card-dark hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-shrink-0 w-14 h-14 grad-blue rounded-xl flex flex-col items-center justify-center text-white shadow-glow-sm">
                    <span className="text-lg font-bold leading-none">
                      {ex.date.split(" ")[1].replace(",", "")}
                    </span>
                    <span className="text-[10px] opacity-75">
                      {ex.date.split(" ")[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">
                          {ex.subject}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                          {ex.code}
                        </p>
                      </div>
                      <Badge className="grad-blue border-0 text-white text-[10px] h-5 px-1.5 flex-shrink-0">
                        {ex.type}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" /> {ex.time} · {ex.duration}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" /> {ex.venue}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="results">
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card-dark">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="text-muted-foreground font-semibold">
                    Rank
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold">
                    Student
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden md:table-cell">
                    Subject
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold">
                    Marks
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold">
                    Grade
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold hidden lg:table-cell">
                    Score Bar
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((r) => (
                  <TableRow
                    key={r.roll}
                    className="border-border hover:bg-accent/50"
                  >
                    <TableCell>
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                        ${
                          r.rank === 1
                            ? "grad-orange text-white shadow-glow-sm"
                            : r.rank <= 3
                              ? "bg-muted text-foreground"
                              : "text-muted-foreground"
                        }`}
                      >
                        {r.rank === 1 ? (
                          <Trophy className="w-3.5 h-3.5" />
                        ) : (
                          r.rank
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-sm text-foreground">
                        {r.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {r.roll}
                      </p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {r.subject}
                    </TableCell>
                    <TableCell className="font-semibold text-sm text-foreground">
                      {r.marks}/{r.total}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-bold text-sm ${gradeColor[r.grade] || "text-foreground"}`}
                      >
                        {r.grade}
                      </span>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-28">
                      <Progress value={r.marks} className="h-2" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
