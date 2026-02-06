import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CONVIVE - Dites-nous quand, nous vous dirons où",
  description: "Trouvez instantanément les restaurants disponibles à Paris",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}