import { Fraunces, Nunito } from "next/font/google";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body" });

export const metadata = {
  title: "Paw Beans · Coffee & Cat Cuddles",
  description: "Paw Beans is a cat café where you sip great Sri Lankan coffee with a purring friend on your lap.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF6EC",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
