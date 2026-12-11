import { readCatalog } from "@/lib/live-catalog";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { ShopProvider } from "@/components/shop/Store";
import { Header, Footer } from "@/components/shop/Shell";
import "./globals.css";
import "./management.css";
export const metadata: Metadata = {
  title: "Kalakriti | Indian Home Decor, Idols & Kitchenware",
  description:
    "Discover Indian home decor, devotional pieces, brass and copper tableware, and gifts at Kalakriti.",
  icons: { icon: "/favicon.svg" },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>
        <ShopProvider catalog={await readCatalog()}>
          <Header />
          <div id="content">{children}</div>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
