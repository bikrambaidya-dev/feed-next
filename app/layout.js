import "./globals.css";

export const metadata = {
  title: "SyncUp – Realtime Coaching Feed",
  description: "Share and discover coaching insights in realtime",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <a href="/" className="logo">SyncUp</a>
          </div>
        </header>
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
