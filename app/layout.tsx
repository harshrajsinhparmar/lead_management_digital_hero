import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lead Management Platform",
  description: "Built for Digital Heroes Training Task",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Toaster position="top-right" richColors closeButton />
        {children}
        <footer className="border-t border-slate-200 py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-6 text-center text-sm text-slate-500">
            <a 
              href="https://digitalheroesco.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-slate-900 underline"
            >
              Built for Digital Heroes Training Task
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
