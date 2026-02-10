function Competences() {
  const skills = [
    { name: "HTML", level: "Confirmé", bar: "w-4/5" },
    { name: "CSS", level: "Intermédiaire", bar: "w-3/4" },
    { name: "React", level: "Débutant", bar: "w-2/4" },
  ];

  return (
    <section id="competence" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        {/* grille 2 colonnes : À propos / Compétences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Colonne gauche : À propos de moi */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              À propos de moi
            </h2>

            <p className="text-slate-400 text-sm md:text-base mb-4">
              Étudiant en informatique, passionné par le développement web et
              les technologies modernes. J&apos;aime créer des interfaces
              propres, efficaces et agréables à utiliser.
            </p>

            <div className="space-y-2 text-sm text-slate-300">
              <p>
                <span className="font-semibold text-slate-100">Âge :</span> 20 ans
              </p>
              <p>
                <span className="font-semibold text-slate-100">Localisation :</span>{" "}
                Yvelines, France
              </p>
              <p>
                <span className="font-semibold text-slate-100">Études :</span>{" "}
                Bachelor informatique – Sup de Vinci
              </p>
              <p>
                <span className="font-semibold text-slate-100">Objectif :</span>{" "}
                Trouver un stage / alternance en développement.
              </p>
            </div>
          </div>

          {/* Colonne droite : Compétences */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Compétences
            </h2>

            <div className="space-y-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-50">
                      {skill.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      {skill.level}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-sky-500 ${skill.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Competences;
