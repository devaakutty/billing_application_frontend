import "./globals.css";

export const metadata = {
  title: "Billing App",
  description: "Next.js + Tailwind Billing App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 font-sans">
        {children}
      </body>
    </html>
  );
}
