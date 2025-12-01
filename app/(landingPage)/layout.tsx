import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";


export const metadata: Metadata = {
  title: "Lumiere",
  description: "A Cosmetics Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
     <div>
        <Navbar/>
        {children}
        <Footer/>
     </div>
        
      
  );
}
