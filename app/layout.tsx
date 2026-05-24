import "./globals.css";

export const metadata = {
  title: "AI Inventory Command Center",
  description: "Futuristic warehouse reservation platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}