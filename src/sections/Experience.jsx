function Experience() {
  return (
    <section id="experience" className="py-20 px-6">        
        <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8 text-slate-100">Expérience</h2>
            <div className="space-y-6">
                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6">
                    <h3 className="text-xl font-semibold text-slate-50">Stagiaire Développeur Web - Entreprise XYZ</h3>
                    <span className="text-sm text-slate-400">Juin 2023 - Août 2023</span>
                    <p className="mt-2 text-slate-300">

                        - Développement de fonctionnalités front-end en React.js.<br />
                        - Collaboration avec l'équipe de conception pour améliorer l'UX.<br />
                        - Participation aux revues de code et aux tests unitaires.
                    </p>
                    <div className="w-full bg-slate-800 rounded-full h-3 mt-1">
                        <div className="bg-blue-600 h-3 rounded-full w-3/4"></div>
                    </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6">
                    <h3 className="text-xl font-semibold text-slate-50">Projet Étudiant - Application de Gestion de Tâches</h3>
                    <span className="text-sm text-slate-400">Septembre 2022 - Décembre 2022</span>
                    <p className="mt-2 text-slate-300">
                        - Conception et développement d'une application web de gestion de tâches.<br />
                        - Utilisation de Node.js pour le back-end et MongoDB pour la base de données.<br />
                        - Implémentation d'une interface utilisateur réactive avec Vue.js.
                    </p>
                    <div className="w-full bg-slate-800 rounded-full h-3 mt-1">
                        <div className="bg-green-600 h-3 rounded-full w-2/4"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}

export default Experience;