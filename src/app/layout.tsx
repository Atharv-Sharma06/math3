import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shell/providers";
import { AppShell } from "@/components/shell/app-shell";

const ui = Instrument_Sans({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const prose = Newsreader({ subsets: ["latin"], variable: "--font-prose", display: "swap", style: ["normal", "italic"] });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code", display: "swap" });

export const metadata: Metadata = {
  title: { default: "NC Math 3 Mastery", template: "%s · NC Math 3 Mastery" },
  description: "Interactive lessons, unlimited practice, exams and spaced review for NC Math 3 Honors.",
  applicationName: "NC Math 3 Mastery",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#121318" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Applies the saved theme before first paint (no light→dark flash). */
const themeScript = `(function(){try{var t=localStorage.getItem('m3-theme')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';if(localStorage.getItem('m3-reduced-motion')==='on')r.classList.add('reduce-motion');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${ui.variable} ${prose.variable} ${code.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
