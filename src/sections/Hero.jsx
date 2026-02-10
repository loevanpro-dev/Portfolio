function Hero() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Colonne gauche : texte */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs md:text-sm text-sky-300 mb-4">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span>Étudiant en informatique</span>
              <span className="text-slate-400">•</span>
              <span>Développeur web</span>
            </div>

            {/* Titre */}
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Je conçois et développe<br />des applications modernes.
            </h1>

            {/* Description */}
            <p className="text-slate-300 mb-6 max-w-xl">
              Étudiant passionné par le développement web, je crée des projets modernes,
              performants et centrés sur l&rsquo;expérience utilisateur.
            </p>

            {/* Boutons */}
            <div className="flex flex-wrap gap-4 mb-6">
              <button className="px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-sm font-medium transition">
                Voir mes projets
              </button>
              <button className="px-5 py-2.5 rounded-lg border border-slate-600 hover:border-slate-400 text-sm font-medium transition">
                Me contacter
              </button>
            </div>

            {/* Tech stack */}
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
              Stack principale
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-300">
              <span className="px-3 py-1 rounded-full bg-slate-800/80">HTML</span>
              <span className="px-3 py-1 rounded-full bg-slate-800/80">CSS</span>
              <span className="px-3 py-1 rounded-full bg-slate-800/80">JavaScript</span>
              <span className="px-3 py-1 rounded-full bg-slate-800/80">React</span>
              <span className="px-3 py-1 rounded-full bg-slate-800/80">Tailwind CSS</span>
            </div>
          </div>

          {/* Colonne droite : avatar / visuel */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-3xl bg-gradient-to-b from-sky-500/20 to-slate-900 border border-sky-500/30 shadow-[0_0_60px_rgba(56,189,248,0.35)] overflow-hidden">
              {/* Pour l’instant un simple cercle/avatar placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-slate-300 text-sm">
                  (Mettra ta 3D / photo ici)
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
