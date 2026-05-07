import './globals.css';

export default function RootLayout({ children }) {
  // Public ENV-ийг энд уншиж байна
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Миний Дэлгүүр";

  return (
    <html lang="mn">
      <body>
        <header className="p-4 bg-gray-100 border-b">
          <nav className="flex justify-between items-center max-w-6xl mx-auto">
            <div className="flex gap-4">
              <a href="/" className="font-semibold">Нүүр</a>
              <a href="/products" className="font-semibold">Бүтээгдэхүүн</a>
            </div>
            
            {/* ENV-ээс авсан нэр энд харагдана */}
            <span className="font-bold text-blue-600">{siteName}</span>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>

        <footer className="p-4 bg-gray-100 border-t mt-8 text-center text-sm">
          {/* Footer дээр бас ашиглаж болно */}
          <p>© 2026 {siteName}.</p>
        </footer>
      </body>
    </html>
  );
}