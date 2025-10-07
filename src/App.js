import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./common/Layout";
import BookIndex from "./pages/BookIndex";
import BookEdit from "./pages/BookEdit";
import BookSearch from "./pages/BookSearch";
import BookShow from "./pages/BookShow";
import BookDetail from "./pages/BookDetail";
import NotFound from "./pages/NotFound";

function App() {
  const STORAGE_KEY = "books";

  const [books, setBooks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed) ? parsed : [];
      return list.map((b) => ({ ...b, isRead: b.isRead ?? false }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResult, setSearchResult] = useState([]);

  const htmlToPlainText = (html) => {
    if (!html) return "";
    let s = html
      .replace(/<\s*br\s*\/?>/gi, "\n")
      .replace(/<\s*wbr\s*\/?>/gi, "")
      .replace(/<\/\s*p\s*>\s*<\s*p[^>]*>/gi, "\n")
      .replace(/<\/\s*p\s*>/gi, "")
      .replace(/<\s*p[^>]*>/gi, "");
    s = s.replace(/<[^>]+>/g, "");
    const doc = new DOMParser().parseFromString(s, "text/html");
    return doc.body.textContent || "";
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <BookIndex
              books={books}
              setBooks={setBooks}
              htmlToPlainText={htmlToPlainText}
            />
          }
        />
        <Route
          path="search"
          element={
            <BookSearch
              books={books}
              setBooks={setBooks}
              htmlToPlainText={htmlToPlainText}
              searchKeyword={searchKeyword}
              setSearchKeyword={setSearchKeyword}
              searchResult={searchResult}
              setSearchResult={setSearchResult}
            />
          }
        />
        <Route
          path="books/google/:googleId"
          element={
            <BookDetail
              books={books}
              setBooks={setBooks}
              htmlToPlainText={htmlToPlainText}
            />
          }
        />
        <Route
          path="books/local/:id"
          element={
            <BookShow
              books={books}
              setBooks={setBooks}
              htmlToPlainText={htmlToPlainText}
            />
          }
        />
        <Route
          path="books/local/:id/edit"
          element={
            <BookEdit
              books={books}
              setBooks={setBooks}
              htmlToPlainText={htmlToPlainText}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
