import "./globals.css";
import Footer from "../frontend/Footer";

export const metadata = {
  title: "ACME Global",
  description: "Recruitment solutions that empower businesses worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
        </body>
    </html>
  );
}
