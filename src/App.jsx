import React from "react";

// Site vitrine TESHNET : les différentes rubriques sont regroupées ici.
function App() {
  return (
    <div>
      {/* En-tête et menu */}
      <header>
        <div className="barre">
          <a href="#accueil"><img src="/teshnet-logo.png" alt="Logo TESHNET" /></a>
          <nav>
            <a href="#accueil">Accueil</a>
            <a href="#apropos">À propos</a>
            <a href="#services">Services</a>
            <a href="#expertises">Expertises</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Accueil */}
      <section className="accueil" id="accueil">
        <h1>Bienvenue chez TESHNET</h1>
        <h2>Des solutions technologiques adaptées à vos besoins</h2>
        <p>TESHNET accompagne les organisations privées et publiques dans la mise en place de solutions logicielles et le conseil en systèmes d'information.</p>
        <a className="bouton" href="#apropos">Découvrir notre entreprise</a>
      </section>

      {/* Présentation */}
      <section className="section" id="apropos">
        <h2 className="titre">À propos de TESHNET</h2><div className="trait"></div>
        <p>TESHNET (TECHNOLOGY SHARE NETWORK. Inc) est une entreprise aux capitaux camerounais spécialisée dans la fourniture de solutions technologiques software adaptées aux systèmes d'information des organisations privées et publiques, ainsi que dans le conseil en systèmes d'information.</p>
        <p>Notre offre est adaptée à chaque client selon son environnement et ses besoins. Elle peut concerner la modernisation complète d'une plateforme Core Banking ou la fourniture de modules pouvant être intégrés aux systèmes informatiques existants.</p>
        <div className="encadre"><h3>Notre mission</h3><p>Participer au renforcement de l'écosystème du secteur de la finance au Cameroun et en Afrique centrale par un accompagnement fiable, innovant et adapté.</p></div>
      </section>

      {/* Services */}
      <section className="section gris" id="services">
        <h2 className="titre">Nos services</h2><div className="trait"></div>
        <p className="centre">Nous proposons plusieurs services pour accompagner les organisations dans leurs projets informatiques.</p>
        <div className="grille">
          <article><h3>Génie logiciel</h3><p>Fourniture de solutions logicielles adaptées aux besoins des organisations.</p></article>
          <article><h3>Audit informatique</h3><p>Inspection des systèmes informatiques pour détecter les failles de sécurité et les problèmes de performance.</p></article>
          <article><h3>Applications Web</h3><p>Conception et réalisation d'applications Web personnalisées.</p></article>
          <article><h3>Équipements informatiques</h3><p>Fourniture d'équipements informatiques adaptés aux besoins des clients.</p></article>
          <article><h3>Gestion électronique des documents</h3><p>Numérisation et organisation des documents et archives pour faciliter leur classement et leur recherche.</p></article>
          <article><h3>Formation</h3><p>Formation aux outils et techniques de collecte, de présentation et d'analyse des données.</p></article>
        </div>
      </section>

      {/* Domaines détaillés */}
      <section className="section" id="expertises">
        <h2 className="titre">Nos domaines d'expertise</h2><div className="trait"></div>
        <div className="bloc"><h3>1. Conseil en systèmes d'information</h3><ul>
          <li>Audit et diagnostic des systèmes d'information</li><li>Analyse organisationnelle</li><li>Scénarios d'organisation des systèmes d'information</li><li>Restructuration et nouvelle architecture</li><li>Schéma directeur informatique</li><li>Études de faisabilité</li>
        </ul></div>
        <div className="bloc"><h3>2. Conception et mise en œuvre de plateformes informatiques</h3><ul>
          <li>Modélisation SIG et bases de données</li><li>Systèmes d'information urbains, environnementaux et routiers</li><li>Analyse spatiale, analyse réseau et géomarketing</li><li>Web-SIG et systèmes d'information mobiles</li>
        </ul></div>
        <div className="bloc"><h3>3. Formations</h3><ul>
          <li>SI et cartographie numérique (SPS/CSPRO, KoboToolbox, STATA)</li><li>Collecte, traitement et intégration des données spatiales</li><li>Web-SIG et SIG mobile (Geoserver, Mapguide, Leaflet, KoboToolbox)</li><li>Modélisation SI et bases de données (PowerAMC, PostGIS, PostgreSQL, Oracle)</li>
        </ul></div>
      </section>

      {/* Méthode de travail */}
      <section className="section gris" id="approche">
        <h2 className="titre">Notre approche</h2><div className="trait"></div>
        <p>TESHNET privilégie une approche basée sur l'écoute des partenaires, l'analyse de leurs besoins et la prise en compte de l'expérience des utilisateurs finaux.</p>
        <div className="grille etapes">
          <article><h3>1. Écoute</h3><p>Comprendre les besoins et les objectifs du client.</p></article>
          <article><h3>2. Diagnostic</h3><p>Analyser la situation et l'environnement existant.</p></article>
          <article><h3>3. Proposition</h3><p>Définir une solution adaptée et réalisable.</p></article>
          <article><h3>4. Accompagnement</h3><p>Assurer le suivi et le support du service fourni.</p></article>
        </div>
      </section>

      {/* Valeurs */}
      <section className="section">
        <h2 className="titre">Nos valeurs</h2><div className="trait"></div>
        <div className="grille">
          <article><h3>Performance et agilité</h3><p>La qualité de nos prestations repose sur l'ingéniosité, la disponibilité et la rigueur de nos équipes.</p></article>
          <article><h3>Innovation</h3><p>Nous suivons les évolutions du marché afin de proposer des réponses adaptées aux nouveaux besoins.</p></article>
          <article><h3>Flexibilité</h3><p>Nous proposons des solutions modulables qui tiennent compte du contexte de chaque client.</p></article>
          <article><h3>Dynamisme</h3><p>Nous encourageons l'amélioration continue et le partage des connaissances au sein des équipes.</p></article>
        </div>
        <div className="encadre"><h3>Notre système de valeur</h3><ul><li>Un diagnostic approprié fondé sur une analyse de l'existant.</li><li>Des propositions de solutions concrètes et adaptées.</li><li>Un support disponible et proactif.</li></ul></div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Vous avez un projet ?</h2><p>Contactez TESHNET pour discuter de vos besoins technologiques.</p>
        <p>Téléphone : <a href="tel:696711760">696 711 760</a></p>
      </section>

      {/* Pied de page */}
      <footer>
        <img src="/teshnet-logo.png" alt="Logo TESHNET" />
        <p>TECHNOLOGY SHARE NETWORK. Inc - TESHNET</p>
        <p>Sarl | NIU : M032318088005T | RC : RC/YAO/2023/B/732</p>
        <p>© {new Date().getFullYear()} TESHNET. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

export default App;
