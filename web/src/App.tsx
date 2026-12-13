/**
 * Required External Modules
 */

import { useCallback, useEffect, useRef, useState } from "react";

import {
  findRandomQuote,
  findQuotesByCategory,
} from "./services/quote.service.js";
import { findCategories } from "./services/category.service.js";

import QuoteCard from "./components/QuoteCard.tsx";
import AddQuoteForm from "./components/QuoteForm.tsx";

import type { Quote } from "./types/quote.interface.js";
import type { Category } from "./types/category.interface.js";

import "./App.css";

/**
 * Quote Page (state + data fetching, tampilan ada di QuoteCard)
 */

function QuotePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const lastQuoteId = useRef<number | undefined>(undefined);
  const latestRequest = useRef(0);

  const loadQuote = useCallback(async (id?: number) => {
    // Hanya hasil request terbaru yang dipakai (mencegah balapan saat klik cepat).
    const requestId = ++latestRequest.current;

    setLoading(true);
    setError("");

    try {
      let next: Quote;

      if (id === undefined) {
        // GET /quote -> satu quote acak. Diulang (maks. 5x) kalau sama dengan sebelumnya.
        next = await findRandomQuote();

        for (let i = 0; i < 5 && next.id === lastQuoteId.current; i++) {
          next = await findRandomQuote();
        }
      } else {
        // GET /quote/category/:id -> semua quote di kategori, lalu pilih acak.
        const quotes = await findQuotesByCategory(id);

        if (quotes.length === 0) {
          throw new Error("No quotes in this category yet");
        }

        const pool =
          quotes.length > 1
            ? quotes.filter((q) => q.id !== lastQuoteId.current)
            : quotes;

        next = pool[Math.floor(Math.random() * pool.length)];
      }

      if (requestId !== latestRequest.current) return;

      lastQuoteId.current = next.id;
      setQuote(next);
    } catch (error) {
      if (requestId !== latestRequest.current) return;

      setQuote(null);
      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      if (requestId === latestRequest.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Kategori hanya untuk dropdown; kalau gagal, dropdown tetap berisi "All categories".
    findCategories()
      .then((data) => {
        if (!cancelled) setCategories(data);
      })
      .catch(() => {});

    loadQuote();

    return () => {
      cancelled = true;
      latestRequest.current++;
    };
  }, [loadQuote]);

  return (
    <QuoteCard
      quote={quote}
      categories={categories}
      categoryId={categoryId}
      loading={loading}
      error={error}
      onCategoryChange={(id) => {
        setCategoryId(id);
        loadQuote(id);
      }}
      onRandom={() => loadQuote(categoryId)}
    />
  );
}

/**
 * App: hash router kecil. "#/" = quote, "#/add" = form POST /quote
 */

const getRoute = () => window.location.hash.replace(/^#/, "") || "/";

function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());

    window.addEventListener("hashchange", onHashChange);

    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route === "/add" ? <AddQuoteForm /> : <QuotePage />;
}

export default App;
