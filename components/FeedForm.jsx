"use client";

import { useState } from "react";
import { createFeed } from "../services/api";

const CATEGORIES = ["general", "fitness", "nutrition", "mindset", "recovery"];
const EMPTY = { title: "", content: "", author: "", category: "general", tags: "" };

export default function FeedForm({ onSuccess }) {
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);

    try {
      await createFeed({ ...form, tags });
      setForm(EMPTY);
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to post feed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="feed-form">
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title" name="title" value={form.title} onChange={handleChange}
          placeholder="e.g. 5 tips for better recovery" maxLength={200} required
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">Content *</label>
        <textarea
          id="content" name="content" value={form.content} onChange={handleChange}
          placeholder="Share your coaching insight..." rows={4} required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            id="author" name="author" value={form.author} onChange={handleChange}
            placeholder="Your name" required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags">Tags (comma-separated)</label>
        <input
          id="tags" name="tags" value={form.tags} onChange={handleChange}
          placeholder="e.g. sleep, hydration, performance"
        />
      </div>

      <button type="submit" disabled={loading} className="btn-submit">
        {loading ? "Posting..." : "Post Feed"}
      </button>
    </form>
  );
}
