import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, CheckCircle, Clock, Library, Search } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/shared/PageHeader";

const books = [
  {
    id: 1,
    title: "Introduction to Algorithms",
    author: "Cormen, Leiserson, Rivest",
    genre: "CS",
    copies: 8,
    available: 3,
    isbn: "978-0-262-03384-8",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "CS",
    copies: 5,
    available: 2,
    isbn: "978-0-13-235088-4",
  },
  {
    id: 3,
    title: "Signals and Systems",
    author: "Alan V. Oppenheim",
    genre: "ECE",
    copies: 6,
    available: 5,
    isbn: "978-0-13-814757-0",
  },
  {
    id: 4,
    title: "Engineering Mathematics",
    author: "B.S. Grewal",
    genre: "Math",
    copies: 12,
    available: 7,
    isbn: "978-81-7409-195-5",
  },
  {
    id: 5,
    title: "Principles of Physics",
    author: "Serway & Jewett",
    genre: "Physics",
    copies: 7,
    available: 0,
    isbn: "978-1-133-42793-6",
  },
  {
    id: 6,
    title: "Database System Concepts",
    author: "Silberschatz, Korth, Sudarshan",
    genre: "CS",
    copies: 9,
    available: 4,
    isbn: "978-0-07-352332-3",
  },
  {
    id: 7,
    title: "Fluid Mechanics",
    author: "Frank White",
    genre: "Mech",
    copies: 5,
    available: 1,
    isbn: "978-0-07-352934-9",
  },
  {
    id: 8,
    title: "Machine Learning: A Probabilistic Perspective",
    author: "Kevin Murphy",
    genre: "CS",
    copies: 4,
    available: 4,
    isbn: "978-0-262-01802-9",
  },
  {
    id: 9,
    title: "Concrete Mathematics",
    author: "Graham, Knuth, Patashnik",
    genre: "Math",
    copies: 3,
    available: 3,
    isbn: "978-0-201-55802-9",
  },
  {
    id: 10,
    title: "The Art of Electronics",
    author: "Horowitz & Hill",
    genre: "ECE",
    copies: 6,
    available: 2,
    isbn: "978-0-521-80926-9",
  },
];

const borrowed = [
  {
    student: "Rahul Sharma",
    book: "Clean Code",
    due: "Mar 8, 2026",
    overdue: false,
  },
  {
    student: "Priya Patel",
    book: "Signals and Systems",
    due: "Mar 5, 2026",
    overdue: false,
  },
  {
    student: "Vikram Reddy",
    book: "Principles of Physics",
    due: "Feb 20, 2026",
    overdue: true,
  },
  {
    student: "Nisha Kapoor",
    book: "Engineering Mathematics",
    due: "Mar 12, 2026",
    overdue: false,
  },
  {
    student: "Arjun Singh",
    book: "Fluid Mechanics",
    due: "Feb 25, 2026",
    overdue: true,
  },
];

const genreGrad = {
  CS: "grad-blue",
  ECE: "grad-purple",
  Math: "grad-teal",
  Physics: "grad-green",
  Mech: "grad-orange",
};

export function LibraryPage() {
  const [search, setSearch] = useState("");

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.genre.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-enter">
      <PageHeader
        icon={Library}
        title="Library"
        description="Book catalog, borrowing records and inventory"
        actionLabel="Add Book"
        variant="green"
      />

      <Tabs defaultValue="catalog">
        <TabsList className="mb-6">
          <TabsTrigger value="catalog">Book Catalog</TabsTrigger>
          <TabsTrigger value="borrowed">Borrowed Books</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <div className="flex gap-3 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search books, authors…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((book) => {
              const gradClass = genreGrad[book.genre] || "grad-teal";
              const isAvail = book.available > 0;
              return (
                <div
                  key={book.id}
                  className="rounded-xl border border-border bg-card p-5 shadow-card-dark
                    hover:shadow-glow hover:-translate-y-0.5 hover:border-primary/30
                    transition-all duration-200 group"
                >
                  {/* Book spine decoration */}
                  <div className={`h-1.5 rounded-full ${gradClass} mb-4`} />

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm text-foreground leading-tight group-hover:text-primary transition-colors">
                      {book.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    {book.author}
                  </p>

                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5">
                      {book.genre}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ISBN: {book.isbn.slice(-7)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-1 text-xs">
                      <BookOpen className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {book.copies} copies
                      </span>
                    </div>
                    <Badge
                      className={`text-[10px] h-5 px-2 border-0 ${
                        isAvail
                          ? "bg-green-500/15 text-green-600 dark:text-green-400"
                          : "bg-red-500/15 text-red-600 dark:text-red-400"
                      }`}
                    >
                      {isAvail ? `${book.available} avail.` : "Not Available"}
                    </Badge>
                  </div>

                  <Button
                    size="sm"
                    disabled={!isAvail}
                    className={`w-full mt-3 text-xs h-8 ${isAvail ? "grad-teal border-0 text-white hover:opacity-90" : ""}`}
                  >
                    {isAvail ? "Borrow" : "Reserve"}
                  </Button>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="borrowed">
          <div className="space-y-3">
            {borrowed.map((b) => (
              <div
                key={b.student + b.book}
                className={`rounded-xl border p-4 shadow-card-dark transition-all duration-200
                ${b.overdue ? "border-red-500/30 bg-red-500/5" : "border-border bg-card hover:border-primary/30"}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {b.book}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Borrowed by{" "}
                      <span className="text-foreground">{b.student}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex items-center gap-1.5 text-xs ${b.overdue ? "text-red-500" : "text-muted-foreground"}`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      Due: {b.due}
                    </span>
                    <Badge
                      className={`text-[10px] border-0 ${
                        b.overdue
                          ? "bg-red-500/15 text-red-600 dark:text-red-400"
                          : "bg-green-500/15 text-green-600 dark:text-green-400"
                      }`}
                    >
                      {b.overdue ? "Overdue" : "On Time"}
                    </Badge>
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      Return
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
