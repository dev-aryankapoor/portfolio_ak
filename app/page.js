import SlantShapes from "./components/SlantShapes";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  
  return (
    <div>
        {/* <SlantShapes /> */}
      <div className="container mx-auto max-w-7xl h-screen">
        <Navbar />
        <Hero />
        <div className="min-h-screen"></div>
      </div>
    </div>
  );
}
