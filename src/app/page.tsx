import Header from "./components/header";
import Navbar from "./components/navbar";
import Projects from "./components/projects";
import { Inter } from "next/font/google";
import Tecnologies from "./components/tecnologies";


const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  
})

export default function Home() {
  return (
    <div className={`${inter.variable}  font-inter antialiased`}>
      <Navbar />
      <Header />
      <Tecnologies/>
      <Projects/>
    </div>
  );
}
