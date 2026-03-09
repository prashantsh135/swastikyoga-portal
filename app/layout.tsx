import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Swastik Yoga",
  description: "Yoga sessions and workshops in India and Australia",
};

import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body>

        <Navbar />

        <main style={{padding:"40px"}}>
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}