"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookRating } from "@/components/book-rating";
import { BooksHeader } from "@/components/books-header";
import type { Book } from "@/data/data";
import { BookOpen, Search } from "lucide-react";
import { useState } from "react";

export default function BooksPage({ books }: { books: Book[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("shelf");
  const categories = ["All", ...new Set(books.map((book) => book.category))];
  const query = searchTerm.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const searchable = [book.title, book.author, book.description, book.category];
    return searchable.some((text) => text.toLowerCase().includes(query))
      && (selectedCategory === "All" || book.category === selectedCategory);
  }).sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <BooksHeader />
      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <p className="mb-3 text-sm font-medium text-blue-600 dark:text-blue-400">My bookshelf</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Books</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
          Books I’ve read on software engineering, architecture, and more.
        </p>
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          {books.length} books
        </p>

        <div className="mt-10 mb-8 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/50">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search aria-hidden="true" className="absolute top-3 left-3 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <Input
                type="search"
                placeholder="Find a book, author, or topic…"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-10 bg-white pl-10 dark:bg-gray-900"
                aria-label="Search books, authors, and topics"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              aria-label="Filter by category"
              className="h-10 min-w-0 rounded-md border border-gray-300 bg-white px-3 text-sm dark:border-gray-600 dark:bg-gray-900"
            >
              {categories.map((category) => <option key={category} value={category}>{category === "All" ? "All categories" : category}</option>)}
            </select>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-gray-300 bg-white px-2 py-1.5 dark:border-gray-600 dark:bg-gray-900">
                <option value="shelf">Shelf order</option>
                <option value="title">Title A–Z</option>
              </select>
            </label>
          </div>
        </div>

        <p role="status" className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          {filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"}{query ? ` matching “${searchTerm.trim()}”` : " on the shelf"}
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => {
            return (
              <Card key={book.isbn} className="flex flex-col transition-shadow hover:shadow-lg">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-blue-50 px-2 py-1 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-200">{book.category}</span>
                  </div>
                  <h2 className="mb-2 text-xl font-bold leading-snug">
                    {book.title}
                  </h2>
                  <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">by {book.author}</p>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{book.description}</p>
                  <div className="mt-auto pt-6">
                    <div className="mb-4 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <BookRating rating={book.rating} /><span aria-hidden="true">·</span><span>{book.pages} pages</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        {filteredBooks.length === 0 && (
          <div className="rounded-xl border border-dashed border-gray-300 px-6 py-14 text-center dark:border-gray-700">
            <BookOpen aria-hidden="true" className="mx-auto mb-4 h-10 w-10 text-gray-400 dark:text-gray-600" />
            <h2 className="text-xl font-semibold">No books found</h2>
            <p className="mt-2 mb-6 text-gray-500 dark:text-gray-400">Try another word, author, or category.</p>
            <Button variant="outline" onClick={clearFilters}>Show all books</Button>
          </div>
        )}
      </main>
    </div>
  );
}
