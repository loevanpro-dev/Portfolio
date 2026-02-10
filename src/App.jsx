import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Competences from "./sections/Competences.jsx";
import Experience from "./sections/Experience.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-24 bg-[#020617] min-h-screen text-slate-100">
        <Hero />
        <Competences />
        <Experience />
      </main>
    </>
  );
}

export default App;
