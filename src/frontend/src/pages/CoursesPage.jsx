import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Search, Star, Users } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";

const courses = [
  {
    id: 1,
    code: "CS301",
    title: "Data Structures & Algorithms",
    dept: "Computer Science",
    credits: 4,
    faculty: "Dr. Priya Nair",
    semester: 5,
    enrolled: 58,
    max: 65,
    rating: 4.8,
    variant: "blue",
  },
  {
    id: 2,
    code: "CS401",
    title: "Machine Learning",
    dept: "Computer Science",
    credits: 4,
    faculty: "Prof. Meena Pillai",
    semester: 7,
    enrolled: 45,
    max: 50,
    rating: 4.9,
    variant: "purple",
  },
  {
    id: 3,
    code: "EC301",
    title: "VLSI Design",
    dept: "Electronics",
    credits: 3,
    faculty: "Dr. Suresh Menon",
    semester: 5,
    enrolled: 38,
    max: 50,
    rating: 4.6,
    variant: "teal",
  },
  {
    id: 4,
    code: "MA201",
    title: "Advanced Calculus",
    dept: "Mathematics",
    credits: 3,
    faculty: "Prof. Kiran Kumar",
    semester: 3,
    enrolled: 72,
    max: 80,
    rating: 4.3,
    variant: "green",
  },
  {
    id: 5,
    code: "CS201",
    title: "Database Management Systems",
    dept: "Computer Science",
    credits: 3,
    faculty: "Dr. Priya Nair",
    semester: 3,
    enrolled: 63,
    max: 70,
    rating: 4.7,
    variant: "blue",
  },
  {
    id: 6,
    code: "PH101",
    title: "Quantum Mechanics",
    dept: "Physics",
    credits: 4,
    faculty: "Dr. Rajesh Iyer",
    semester: 1,
    enrolled: 55,
    max: 60,
    rating: 4.5,
    variant: "orange",
  },
  {
    id: 7,
    code: "ME401",
    title: "Fluid Mechanics",
    dept: "Mechanical",
    credits: 3,
    faculty: "Dr. Vinod Patel",
    semester: 7,
    enrolled: 32,
    max: 45,
    rating: 4.4,
    variant: "orange",
  },
  {
    id: 8,
    code: "CS501",
    title: "Computer Networks",
    dept: "Computer Science",
    credits: 4,
    faculty: "Prof. Meena Pillai",
    semester: 9,
    enrolled: 28,
    max: 40,
    rating: 4.6,
    variant: "purple",
  },
];

const variantBg = {
  blue: "grad-blue",
  teal: "grad-teal",
  purple: "grad-purple",
  green: "grad-green",
  orange: "grad-orange",
};

export function CoursesPage() {
  const [search, setSearch] = useState("");

  const filtered = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.dept.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-enter">
      <PageHeader
        icon={BookOpen}
        title="Courses"
        description={`${courses.length} active courses across all departments`}
        actionLabel="Add Course"
        variant="purple"
      />

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search courses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((c) => {
          const fillPct = Math.round((c.enrolled / c.max) * 100);
          const gradClass = variantBg[c.variant] || "grad-teal";
          return (
            <div
              key={c.id}
              className="rounded-xl border border-border bg-card p-5 shadow-card-dark
                hover:shadow-glow hover:-translate-y-0.5 hover:border-primary/30
                transition-all duration-200 cursor-pointer group"
            >
              {/* Code chip */}
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`px-2.5 py-1 rounded-lg ${gradClass} shadow-glow-sm`}
                >
                  <span className="text-xs font-bold text-white">{c.code}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-semibold text-foreground">
                    {c.rating}
                  </span>
                </div>
              </div>

              <h3 className="font-semibold text-sm text-foreground leading-tight mb-1 group-hover:text-primary transition-colors">
                {c.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{c.dept}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {c.enrolled}/{c.max} students
                  </span>
                  <span
                    className={`font-semibold ${fillPct >= 90 ? "text-orange-500" : "text-muted-foreground"}`}
                  >
                    {fillPct}%
                  </span>
                </div>
                <Progress value={fillPct} className="h-1.5" />
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {c.faculty}
                </span>
                <Badge variant="outline" className="text-[10px] h-5 px-1.5">
                  {c.credits} cr
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
