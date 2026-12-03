import { Geist, Geist_Mono, Marcellus } from "next/font/google";
import FloatingContactActions from "@/components/ui/FloatingContactActions";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Abhinav Agro Farm | Agri-Tourism & Village Experiences",
  description:
    "Discover agriculture, traditional village life, wellness retreats, educational visits, and celebrations at Abhinav Agro Farm in Sahaspur, Dehradun.",
  icons: {
    icon: "/fav-icon.webp",
    shortcut: "/fav-icon.webp",
    apple: "/fav-icon.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${marcellus.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingContactActions />
      </body>
    </html>
  );
}
