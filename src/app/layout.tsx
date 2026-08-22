import "./globals.css";

export const metadata = {
  title: "SpendWise Studio",
  description: "Personal Finance Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-[#0d1017] antialiased">{children}</body>
    </html>
  );
}
