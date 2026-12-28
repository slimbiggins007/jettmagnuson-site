import type { Metadata } from "next";
import Header from "@/components/Header";
import Terminal from "@/components/Terminal";
import { intro } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Jett Magnuson",
    template: "%s · Jett Magnuson",
  },
  description: intro.lead,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <Header />
          <main>{children}</main>
        </div>
        <Terminal />
      </body>
    </html>
  );
}
