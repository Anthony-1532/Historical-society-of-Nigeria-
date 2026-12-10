import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/site";

export const metadata: Metadata = {
  title: {
    default: "Historical Society of Nigeria | Scholarship, Memory & Public Life",
    template: "%s | Historical Society of Nigeria",
  },
  description:
    "The Historical Society of Nigeria advances historical scholarship, supports the teaching of history, and promotes research, publication and public understanding of Nigeria's past.",
  applicationName: "Historical Society of Nigeria",
  keywords: [
    "Historical Society of Nigeria",
    "Nigerian history",
    "historical scholarship",
    "history research",
    "Journal of the Historical Society of Nigeria",
    "history education",
  ],
  openGraph: {
    type: "website",
    title: "Historical Society of Nigeria",
    description:
      "Advancing historical scholarship, strengthening the teaching of history and preserving knowledge of Nigeria's past.",
    siteName: "Historical Society of Nigeria",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Historical Society of Nigeria",
    description:
      "Advancing historical scholarship, strengthening the teaching of history and preserving knowledge of Nigeria's past.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
