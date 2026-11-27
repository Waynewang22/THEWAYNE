import Link from "next/link";
import "./site.css";

export const metadata = {
  title: "WAYNE | Jacket & Eyeglasses",
  description: "Shop the WAYNE black hooded jacket and dark-frame eyeglasses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="shell header-inner">
            <Link className="brand" href="/">WAYNE</Link>
            <nav aria-label="Main navigation">
              <Link href="/#products">Shop</Link>
              <Link href="/#cart">Cart</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer"><div className="shell brand">WAYNE</div></footer>
      </body>
    </html>
  );
}
