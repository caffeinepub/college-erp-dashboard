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
import { AlertTriangle, CreditCard, Download, Search } from "lucide-react";
import { CheckCircle, TrendingUp, Users, XCircle } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";
import { StatCard } from "../components/shared/StatCard";

const fees = [
  {
    id: 1,
    name: "Rahul Sharma",
    roll: "CS21001",
    amount: 45000,
    paid: 45000,
    due: "Mar 15, 2026",
    status: "Paid",
    method: "Online",
  },
  {
    id: 2,
    name: "Priya Patel",
    roll: "EC21002",
    amount: 48000,
    paid: 48000,
    due: "Mar 15, 2026",
    status: "Paid",
    method: "Bank",
  },
  {
    id: 3,
    name: "Arjun Singh",
    roll: "ME22003",
    amount: 42000,
    paid: 21000,
    due: "Mar 15, 2026",
    status: "Pending",
    method: "–",
  },
  {
    id: 4,
    name: "Ananya Iyer",
    roll: "CS20004",
    amount: 45000,
    paid: 45000,
    due: "Feb 28, 2026",
    status: "Paid",
    method: "Online",
  },
  {
    id: 5,
    name: "Vikram Reddy",
    roll: "CE22005",
    amount: 40000,
    paid: 0,
    due: "Feb 15, 2026",
    status: "Overdue",
    method: "–",
  },
  {
    id: 6,
    name: "Nisha Kapoor",
    roll: "CS23006",
    amount: 45000,
    paid: 45000,
    due: "Mar 15, 2026",
    status: "Paid",
    method: "Cash",
  },
  {
    id: 7,
    name: "Rohan Verma",
    roll: "EC20007",
    amount: 48000,
    paid: 36000,
    due: "Mar 15, 2026",
    status: "Pending",
    method: "–",
  },
  {
    id: 8,
    name: "Deepika Nair",
    roll: "ME23008",
    amount: 42000,
    paid: 0,
    due: "Jan 31, 2026",
    status: "Overdue",
    method: "–",
  },
  {
    id: 9,
    name: "Aditya Kumar",
    roll: "CS22009",
    amount: 45000,
    paid: 45000,
    due: "Mar 15, 2026",
    status: "Paid",
    method: "Online",
  },
  {
    id: 10,
    name: "Sneha Pillai",
    roll: "EC23010",
    amount: 48000,
    paid: 24000,
    due: "Mar 15, 2026",
    status: "Pending",
    method: "–",
  },
];

const statusStyle = {
  Paid: {
    badge: "bg-green-500/15 text-green-600 dark:text-green-400 border-0",
    icon: "text-green-500",
  },
  Pending: {
    badge: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-0",
    icon: "text-yellow-500",
  },
  Overdue: {
    badge: "bg-red-500/15 text-red-600 dark:text-red-400 border-0",
    icon: "text-red-500",
  },
};

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

export function FeesPage() {
  const [search, setSearch] = useState("");

  const filtered = fees.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.roll.toLowerCase().includes(search.toLowerCase()),
  );

  const totalCollected = fees
    .filter((f) => f.status === "Paid")
    .reduce((s, f) => s + f.paid, 0);
  const totalPending = fees
    .filter((f) => f.status === "Pending")
    .reduce((s, f) => s + (f.amount - f.paid), 0);
  const totalOverdue = fees
    .filter((f) => f.status === "Overdue")
    .reduce((s, f) => s + f.amount, 0);

  return (
    <div className="page-enter">
      <PageHeader
        icon={CreditCard}
        title="Fees Management"
        description="Track fee payments and manage outstanding dues"
        actionLabel="Record Payment"
        variant="orange"
      />

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={TrendingUp}
          label="Total Collected"
          value={`₹${(totalCollected / 100000).toFixed(1)}L`}
          variant="green"
        />
        <StatCard
          icon={Users}
          label="Paid Students"
          value={fees.filter((f) => f.status === "Paid").length.toString()}
          variant="teal"
        />
        <StatCard
          icon={AlertTriangle}
          label="Pending"
          value={`₹${(totalPending / 1000).toFixed(0)}K`}
          variant="orange"
        />
        <StatCard
          icon={XCircle}
          label="Overdue"
          value={`₹${(totalOverdue / 1000).toFixed(0)}K`}
          variant="purple"
        />
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or roll…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" /> Export
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card-dark">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground font-semibold">
                Student
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">
                Total Fee
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden md:table-cell">
                Paid
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden lg:table-cell">
                Balance
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden xl:table-cell">
                Due Date
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden xl:table-cell">
                Method
              </TableHead>
              <TableHead className="text-muted-foreground font-semibold">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((f) => {
              const balance = f.amount - f.paid;
              const initials = f.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              const style = statusStyle[f.status];
              return (
                <TableRow
                  key={f.id}
                  className="border-border hover:bg-accent/50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="grad-orange text-white text-xs font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm text-foreground">
                          {f.name}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {f.roll}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-foreground font-medium">
                    {fmt(f.amount)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-green-500 font-medium">
                    {fmt(f.paid)}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span
                      className={`text-sm font-semibold ${balance > 0 ? "text-red-500" : "text-muted-foreground"}`}
                    >
                      {balance > 0 ? fmt(balance) : "–"}
                    </span>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell text-sm text-muted-foreground">
                    {f.due}
                  </TableCell>
                  <TableCell className="hidden xl:table-cell text-sm text-muted-foreground">
                    {f.method}
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${style.badge}`}>
                      {f.status}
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
