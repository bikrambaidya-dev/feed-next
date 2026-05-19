"use client";

import { useEffect, useRef, useState } from "react";
import { getFeeds } from "../services/api";
import { getSocket } from "../services/socket";

const CATEGORY_COLORS = {
  general:   { bg: "#f1f5f9", text: "#475569" },
  fitness:   { bg: "#fee2e2", text: "#b91c1c" },
  nutrition: { bg: "#dcfce7", text: "#15803d" },
  mindset:   { bg: "#ede9fe", text: "#7c3aed" },
  recovery:  { bg: "#dbeafe", text: "#1d4ed8" },
};

function FeedCard({ feed }) {
  const color = CATEGORY_COLORS[feed.category] || CATEGORY_COLORS.general;
  return (
    <div className="feed-card">
      <div className="feed-header">
        <span className="feed-category" style={{ background: color.bg, color: color.text }}>
          {feed.category}
        </span>
        <span className="feed-author">{feed.author}</span>
        <span className="feed-date">{new Date(feed.createdAt).toLocaleString()}</span>
      </div>
      <h3 className="feed-title">{feed.title}</h3>
      <p className="feed-content">{feed.content}</p>
      {feed.tags?.length > 0 && (
        <div className="feed-tags">
          {feed.tags.map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FeedList() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);
  const seenIds = useRef(new Set());

  useEffect(() => {
    getFeeds()
      .then((feeds) => {
        feeds.forEach((f) => seenIds.current.add(f._id));
        setFeeds(feeds);
      })
      .catch(() => setError("Failed to load feeds. Please refresh."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const onConnect    = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onNewFeed    = (feed) => {
      if (seenIds.current.has(feed._id)) return;
      seenIds.current.add(feed._id);
      setFeeds((prev) => [feed, ...prev]);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("new_feed", onNewFeed);
    setConnected(socket.connected);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("new_feed", onNewFeed);
    };
  }, []);

  if (loading) return <p className="status-msg">Loading feeds...</p>;
  if (error)   return <p className="status-msg error">{error}</p>;

  return (
    <div>
      <div className={`socket-status ${connected ? "online" : "offline"}`}>
        {connected ? "Live" : "Reconnecting..."}
      </div>
      {feeds.length === 0 ? (
        <p className="status-msg">No feeds yet. Be the first to post!</p>
      ) : (
        <div className="feed-list">
          {feeds.map((feed) => <FeedCard key={feed._id} feed={feed} />)}
        </div>
      )}
    </div>
  );
}
