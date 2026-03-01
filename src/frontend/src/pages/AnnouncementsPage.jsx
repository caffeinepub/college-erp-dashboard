import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  Bell,
  Info,
  Megaphone,
  PartyPopper,
  Plus,
  Search,
} from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";

const announcements = [
  {
    id: 1,
    title: "Mid-Semester Examination Schedule Released",
    body: "The mid-semester examination schedule for March 2026 has been officially released. All students are requested to check their respective exam halls, timings, and seating arrangements on the ERP portal. No change of hall will be entertained after March 1st.",
    author: "Examination Controller",
    date: "Feb 28, 2026",
    priority: "High",
    category: "Examination",
    pinned: true,
  },
  {
    id: 2,
    title: "Fee Submission Deadline – March 15, 2026",
    body: "This is a reminder that the last date for fee submission for Semester 6 is March 15, 2026. Students who fail to pay before the deadline will be charged a fine of ₹500 per day. Online payment is available 24/7 via the ERP portal.",
    author: "Accounts Department",
    date: "Feb 26, 2026",
    priority: "High",
    category: "Finance",
    pinned: true,
  },
  {
    id: 3,
    title: "Annual Tech Symposium 2026 – Call for Papers",
    body: "TechVista 2026, the Annual Technology Symposium, will be held on March 20, 2026. Students and faculty are invited to submit research papers, project demonstrations, and poster presentations. The last date for abstract submission is March 5, 2026.",
    author: "Student Activities Cell",
    date: "Feb 24, 2026",
    priority: "Medium",
    category: "Event",
    pinned: false,
  },
  {
    id: 4,
    title: "Library Hours Extended During Exam Season",
    body: "The central library will operate with extended hours from March 1–20 to support students during the examination period. New timings: Monday–Saturday: 7:00 AM – 11:00 PM, Sunday: 9:00 AM – 8:00 PM.",
    author: "Chief Librarian",
    date: "Feb 22, 2026",
    priority: "Low",
    category: "General",
    pinned: false,
  },
  {
    id: 5,
    title: "Campus Wi-Fi Upgrade – Scheduled Downtime",
    body: "The IT department will be upgrading the campus Wi-Fi infrastructure on March 3, 2026 between 10:00 PM and 2:00 AM. During this window, internet services on campus will be unavailable. Please plan your activities accordingly.",
    author: "IT Department",
    date: "Feb 20, 2026",
    priority: "Medium",
    category: "IT",
    pinned: false,
  },
  {
    id: 6,
    title: "Congratulations – Placement Drive Results",
    body: "We are proud to announce that 247 students from the 2026 batch have been successfully placed through the campus recruitment drive. Top recruiters include Google, Microsoft, Amazon, Infosys, and TCS. Congratulations to all placed students!",
    author: "Placement Cell",
    date: "Feb 18, 2026",
    priority: "Low",
    category: "Placement",
    pinned: false,
  },
];

const priorityConfig = {
  High: {
    badge: "bg-red-500/15 text-red-600 dark:text-red-400 border-0",
    icon: AlertTriangle,
    iconColor: "text-red-500",
    dot: "bg-red-500",
  },
  Medium: {
    badge: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-0",
    icon: Info,
    iconColor: "text-yellow-500",
    dot: "bg-yellow-500",
  },
  Low: {
    badge: "bg-green-500/15 text-green-600 dark:text-green-400 border-0",
    icon: Bell,
    iconColor: "text-green-500",
    dot: "bg-green-500",
  },
};

const categoryIcon = {
  Examination: Megaphone,
  Finance: AlertTriangle,
  Event: PartyPopper,
  General: Info,
  IT: Info,
  Placement: PartyPopper,
};

const categoryGrad = {
  Examination: "grad-blue",
  Finance: "grad-orange",
  Event: "grad-purple",
  General: "grad-teal",
  IT: "grad-teal",
  Placement: "grad-green",
};

export function AnnouncementsPage() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const filtered = announcements.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.body.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-enter">
      <PageHeader
        icon={Bell}
        title="Announcements"
        description="Campus news, notices, and important updates"
        actionLabel="Post Announcement"
        onAction={() => setOpen(true)}
        variant="purple"
      />

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search announcements…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((ann) => {
          const pCfg = priorityConfig[ann.priority];
          const CatIcon = categoryIcon[ann.category] || Bell;
          const gradClass = categoryGrad[ann.category] || "grad-purple";
          const isExpanded = expanded === ann.id;

          return (
            <div
              key={ann.id}
              className={`rounded-xl border bg-card shadow-card-dark transition-all duration-200
                ${ann.pinned ? "border-primary/30" : "border-border hover:border-primary/20"}`}
            >
              <button
                type="button"
                className="w-full text-left p-5"
                onClick={() => setExpanded(isExpanded ? null : ann.id)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 p-2.5 rounded-xl ${gradClass} shadow-glow-sm`}
                  >
                    <CatIcon className="w-4 h-4 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-1.5">
                      {ann.pinned && (
                        <Badge className="text-[10px] h-5 px-1.5 grad-teal border-0 text-white">
                          Pinned
                        </Badge>
                      )}
                      <Badge className={`text-[10px] h-5 px-1.5 ${pCfg.badge}`}>
                        {ann.priority} Priority
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-[10px] h-5 px-1.5"
                      >
                        {ann.category}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-foreground text-sm leading-tight">
                      {ann.title}
                    </h3>

                    {!isExpanded && (
                      <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                        {ann.body}
                      </p>
                    )}

                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span>{ann.author}</span>
                      <span>·</span>
                      <span>{ann.date}</span>
                    </div>
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 pb-5">
                  <div className="border-t border-border pt-4 mt-0">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {ann.body}
                    </p>
                    <div className="flex gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-7"
                      >
                        Share
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-7"
                      >
                        Print
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Post Announcement dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">
              Post Announcement
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input placeholder="Announcement title" />
            </div>
            <div className="space-y-1.5">
              <Label>Content</Label>
              <Textarea placeholder="Write announcement details…" rows={4} />
            </div>
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Input placeholder="High / Medium / Low" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              className="grad-purple border-0 text-white hover:opacity-90"
              onClick={() => setOpen(false)}
            >
              Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
