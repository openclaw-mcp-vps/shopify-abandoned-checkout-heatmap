import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Checkout Heatmap — See Where Customers Drop Off",
  description: "Visual heatmaps showing exactly where customers abandon your Shopify checkout. Fix leaks, recover revenue."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6e15a118-47a1-4596-be2b-ada65a3c302d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
