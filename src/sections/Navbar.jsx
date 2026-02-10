function Navbar () {
  return (
    <nav className="flex justify-between items-center p-4 bg-[#0d1117]/80 backdrop-blur-md border-b border-white/5 text-white fixed top-0 left-0 w-full z-50 ">
        <div className="max-w-6xl mx-auto w-full flex justify-between items-center px-4 md:px-6">
            <h1 className="text-xl font-bold">Loevan.dev</h1>
            <ul className="flex gap-8 ">
              <li><a href="#home" >Acceuil</a></li>
                <li><a href="#competence">Compétence</a></li>
                <li><a href="#projet">Projets</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
      </div>
      
    </nav>
  )
}

export default Navbar