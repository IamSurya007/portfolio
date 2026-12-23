import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { AmbientBackground } from "@/components/ambient-background";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/ui/navbar";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/google-tag-manager";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { Footer } from "@/components/footer";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Surya Pillutla — Full-Stack Engineer",
  description: "Full-stack engineer building reliable mobile, web and cloud systems with Flutter, React/Angular, Node.js and AWS.",
  keywords: ["Full Stack Developer", "Mobile Developer", "Flutter", "Angular", "Next.js", "TypeScript", "React", "Web Development", "AWS", "Node.js"],
  authors: [{ name: "Surya Pillutla" }],
  openGraph: {
    title: "Surya Pillutla — Full-Stack Engineer",
    description: "Full-stack engineer building reliable mobile, web and cloud systems with Flutter, React/Angular, Node.js and AWS.",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Surya Pillutla — Full-Stack Engineer",
    description: "Full-stack engineer building reliable mobile, web and cloud systems with Flutter, React/Angular, Node.js and AWS.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Links to the blog appear by themselves once the first post is published.
  const showBlog = getPosts().length > 0;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${serif.variable} ${mono.variable} font-sans antialiased`} suppressHydrationWarning>
        <GoogleTagManagerNoScript />
        <GoogleTagManager />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScroll />
          <AmbientBackground />
          <ScrollProgress />
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer showBlog={showBlog} />
          <CommandPalette showBlog={showBlog} />
        </ThemeProvider>
      </body>
    </html>
  );
}
