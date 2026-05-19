"use client";

import { useState } from "react";
import FeedList from "./FeedList";
import FeedForm from "./FeedForm";

export default function HomeClient() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Coaching Feed</h1>
        <button className="btn-new-post" onClick={() => setOpen(true)}>+ New Post</button>
      </div>

      <FeedList />

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">New Post</h2>
              <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
            </div>
            <FeedForm onSuccess={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
