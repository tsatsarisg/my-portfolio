"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CollectionLayout } from "@/components/collection-layout";
import type { Book } from "@/data/data";

export default function BooksPage({ books }: { books: Book[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("shelf");
  const categories = ["All", ...new Set(books.map((book) => book.category))];
  const query = searchTerm.trim().toLowerCase();
  const hasFilters = Boolean(query) || selectedCategory !== "All";
  const filteredBooks = books.filter((book) =>
    [book.title, book.author, book.description, book.category].some((text) => text.toLowerCase().includes(query))
    && (selectedCategory === "All" || book.category === selectedCategory)
  ).sort((a, b) => sort === "title" ? a.title.localeCompare(b.title) : 0);

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <CollectionLayout>
      <div className="mt-10 grid gap-4 border-y py-6 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="min-w-0 text-sm font-medium">Search
          <Input type="search" placeholder="Title, author, or topic" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} className="mt-2 h-11 bg-background" />
        </label>
        <label className="min-w-0 text-sm font-medium">Category
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="collection-select">
            {categories.map((category) => <option key={category} value={category}>{category === "All" ? "All categories" : category}</option>)}
          </select>
        </label>
        <label className="min-w-0 text-sm font-medium">Order
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="collection-select">
            <option value="shelf">Shelf order</option><option value="title">Title A–Z</option>
          </select>
        </label>
      </div>
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3 text-sm text-muted-foreground">
        <p role="status">{filteredBooks.length} of {books.length} books</p>
        {hasFilters && <button type="button" className="quiet-link min-h-11" onClick={clearFilters}>Clear filters</button>}
      </div>
      <ul className="divide-y">
        {filteredBooks.map((book) => (
          <li key={book.isbn} className="grid gap-3 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <p className="pt-1 text-sm text-primary">{book.category}</p>
            <div>
              <h2 className="text-xl leading-snug font-semibold tracking-tight">{book.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{book.author}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{book.description}</p>
            </div>
          </li>
        ))}
      </ul>
      {filteredBooks.length === 0 && (
        <div className="border-t py-12">
          <h2 className="text-lg font-semibold">No books found</h2>
          <p className="mt-2 mb-5 text-muted-foreground">Try another title, author, or category.</p>
          <Button variant="outline" onClick={clearFilters}>Show all books</Button>
        </div>
      )}
    </CollectionLayout>
  );
}
