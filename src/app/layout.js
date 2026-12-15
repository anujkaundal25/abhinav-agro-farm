import { Lobster, Playfair_Display, Poppins } from "next/font/google";
import FloatingContactActions from "@/components/ui/FloatingContactActions";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Motion from "@/components/ui/Motion";
import "./globals.css";

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: "400",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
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
      className={`${lobster.variable} ${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingContactActions />
        <SmoothScroll />
        <Motion />
      </body>
    </html>
  );
}
