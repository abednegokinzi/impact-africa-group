import React, { useState } from 'react'
import {
  ArrowRight, Menu, X, MapPin, ShieldCheck, Fuel, Video, Gauge, Truck,
  Settings, Phone, Mail, Radio, Activity, Clock3, ChevronRight, CheckCircle2,
  Package, Camera, Route, Building2, Pickaxe, Container, Wrench, Network,
  Eye, Signal, Play, FileText, Headphones, Globe2, Zap, CircleDot
} from 'lucide-react'

const nav = [
  ['Produits', '#produits'], ['Solutions', '#solutions'], ['Secteurs', '#secteurs'],
  ['Expertise', '#expertise'], ['Partenaires', '#partenaires'], ['À propos', '#apropos']
]
const products = [
  { icon: Radio, tag: 'LOCALISATION', title: 'Traceurs GPS véhicules', text: 'Dispositifs de géolocalisation pour voitures, utilitaires, camions et engins.' },
  { icon: Package, tag: 'ACTIFS & ÉQUIPEMENTS', title: 'Traceurs autonomes', text: 'Suivi des remorques, conteneurs, équipements et actifs mobiles.' },
  { icon: Camera, tag: 'VIDÉO TÉLÉMATIQUE', title: 'Caméras embarquées', text: 'Surveillance vidéo, visibilité cabine et documentation des événements.' },
  { icon: Activity, tag: 'DONNÉES VÉHICULE', title: 'Capteurs & accessoires', text: 'Solutions complémentaires pour remonter les données utiles du terrain.' },
  { icon: Network, tag: 'CONNECTIVITÉ', title: 'Équipements de communication', text: 'Éléments de connectivité et d’intégration pour systèmes télématiques.' },
  { icon: Settings, tag: 'INTÉGRATION', title: 'Solutions sur mesure', text: 'Configuration des équipements selon le véhicule et le contexte d’exploitation.' }
]
const solutions = [
  { icon: Route, title: 'Gestion intelligente de flotte', text: 'Consultez les véhicules en mouvement, à l’arrêt ou hors communication, suivez les remorques, regroupez les véhicules et centralisez les rapports d’exploitation.' },
  { icon: ShieldCheck, title: 'Sécurité & protection des actifs', text: 'Recevez des alertes en cas d’excès de vitesse, d’entrée ou sortie de zone, d’arrêt prolongé, de perte de communication GPS ou de déplacement non autorisé.' },
  { icon: Fuel, title: 'Suivi du carburant', text: 'Suivez le niveau de carburant, détectez les remplissages et variations anormales, puis consultez l’analyse de consommation et l’historique des opérations.' },
  { icon: Video, title: 'Vidéosurveillance & vidéo télématique', text: 'Associez les séquences vidéo à la position GPS pour documenter les incidents, analyser les événements et renforcer la protection des conducteurs, véhicules et marchandises.' },
  { icon: Gauge, title: 'Analyse de conduite & performance', text: 'Consultez les rapports de trajets, le kilométrage, les temps de conduite et d’arrêt, ainsi que les analyses d’activité et rapports périodiques.' },
  { icon: Eye, title: 'Supervision des opérations', text: 'Rassemblez les informations essentielles pour faciliter le suivi quotidien et la prise de décision.' }
]
const sectors = [
  { icon: Truck, name: 'Transport & logistique', desc: 'Optimisez les opérations et contrôlez les véhicules de transport et de livraison.' },
  { icon: Pickaxe, name: 'Mines & industries', desc: 'Suivez les engins, véhicules et équipements sur vos différents sites.' },
  { icon: Container, name: 'BTP & construction', desc: 'Contrôlez les déplacements et l’utilisation des engins sur les chantiers.' },
  { icon: Fuel, name: 'Citernes & transport de produits', desc: 'Renforcez la traçabilité et la sécurité des opérations de transport.' },
  { icon: Building2, name: 'Entreprises & organisations', desc: 'Centralisez la gestion et la supervision de votre parc automobile.' },
  { icon: ShieldCheck, name: 'ONG & services', desc: 'Améliorez la visibilité et la sécurité des véhicules en mission.' }
]
const benefits = [
  ['01', 'Installation GPS', 'Installation professionnelle des équipements télématiques dans vos véhicules et équipements.'],
  ['02', 'Configuration', 'Paramétrage des véhicules, capteurs, alertes et rapports selon vos besoins.'],
  ['03', 'Formation', 'Formation des opérateurs à l’utilisation de la plateforme de gestion de flotte.'],
  ['04', 'Maintenance & assistance', 'Diagnostic, maintenance et assistance pour préserver la continuité du service.']
]
function App() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [formStep, setFormStep] = useState(1)
  const submit = e => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = [...data.entries()].map(([k, v]) => k + ': ' + v).join('\n')
    window.location.href = 'mailto:impactgroupafrica@gmail.com?subject=' + encodeURIComponent('Demande de projet - Impact Africa Group') + '&body=' + encodeURIComponent(body)
    setSent(true)
  }
  return <>
    <div className="topline"><span>Solutions de géolocalisation, télématique & sécurité</span><div><a href="mailto:impactgroupafrica@gmail.com"><Mail size={13}/> impactgroupafrica@gmail.com</a><a href="tel:+243802293667"><Phone size={13}/> +243 802 293 667</a></div></div>
    <header className="header">
      <a className="brand" href="#" aria-label="Accueil Impact Africa Group"><img src="/images/impact-africa-logo.svg" alt="Impact Africa Group"/></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav nav-open' : 'nav'}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#devis" onClick={() => setOpen(false)}>Demander un devis <ArrowRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i/> IMPACT AFRICA GROUP SARL <b className="eyebrow-sep">/</b> TECHNOLOGIES CONNECTÉES</span>
            <h1>Vos opérations en mouvement.<br/><em>Gardez le contrôle.</em></h1>
            <p>Nous accompagnons les entreprises avec des solutions de télématique, de géolocalisation GPS et de gestion intelligente des véhicules et équipements. Localisez, contrôlez et optimisez votre flotte en temps réel.</p>
            <div className="hero-actions"><a className="button primary" href="#solutions">Explorer nos solutions <ArrowRight size={17}/></a><a className="button ghost" href="#produits">Voir les équipements <ChevronRight size={16}/></a></div>
            <div className="hero-proof"><span><ShieldCheck/> Sécurité & visibilité</span><span><Activity/> Données opérationnelles</span><span><Globe2/> Expertise en RDC</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustration d'une interface de supervision de flotte">
            <div className="hero-visual-label"><span className="live-dot"/> APERÇU DE SUPERVISION <b>LIVE VIEW</b></div>
            <div className="control-panel">
              <div className="panel-toolbar"><span className="panel-brand"><CircleDot/> IMPACT <b>FLEET</b></span><span className="panel-status">ENVIRONNEMENT DE DÉMONSTRATION</span></div>
              <div className="panel-body">
                <aside className="panel-sidebar"><i/><i/><i/><i/><i/></aside>
                <div className="panel-map"><div className="map-grid"/><div className="map-river"/><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-road road-c"/><div className="route-line"/><span className="map-pin pin-a"><Truck/></span><span className="map-pin pin-b"><MapPin/></span><span className="map-pin pin-c"><Truck/></span><div className="map-info"><b>Véhicule suivi</b><small>Position simulée · Kinshasa</small><strong>En déplacement</strong></div><span className="map-zone">ZONE DE SUIVI</span></div>
              </div>
              <div className="panel-bottom"><div><small>FLOTTE</small><b><span/> Vue centralisée</b></div><div><small>ALERTES</small><b>Configuration personnalisable</b></div><div><small>DONNÉES</small><b>Suivi télématique</b></div></div>
            </div>
            <div className="hero-float float-a"><span><Truck/></span><div><b>Suivi des véhicules</b><small>Une vue unifiée de votre flotte</small></div></div>
            <div className="hero-float float-b"><ShieldCheck/><span><b>Vos actifs mieux protégés</b><small>Des informations utiles à l’action</small></span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>GÉOLOCALISER</span><span>SUPERVISER</span><span>ANALYSER</span><span>SÉCURISER</span><span>OPTIMISER</span></div>
      </section>

      <section className="fleet-proof section" aria-label="Capacité de suivi de flotte"><div><span className="eyebrow blue">UNE FLOTTE SOUS CONTRÔLE</span><strong>136</strong><b>UNITÉS ACTUELLEMENT SUIVIES</b></div><p>Notre expérience opérationnelle couvre le suivi de véhicules, camions, citernes, remorques et engins de chantier.</p><div className="fleet-types"><span>Véhicules</span><span>Camions</span><span>Citernes</span><span>Remorques</span><span>Engins de chantier</span></div></section>

      <section className="intro section" id="apropos"><div><span className="eyebrow blue">IMPACT AFRICA GROUP</span><h2>La technologie doit rapprocher le terrain de la décision.</h2></div><div><p>Spécialisés dans les solutions de télématique, de géolocalisation et de gestion intelligente des véhicules et équipements, nous aidons les organisations à réduire leurs coûts d’exploitation, améliorer la sécurité et obtenir une meilleure visibilité sur leur flotte.</p><a className="text-link" href="#expertise">Découvrir notre approche <ArrowRight size={16}/></a></div></section>

      <section className="product-section section" id="produits"><div className="section-heading"><div><span className="eyebrow blue">PRODUITS & ÉQUIPEMENTS</span><h2>Des équipements adaptés<br/>à vos besoins de terrain.</h2></div><p>Explorez les grandes familles de technologies que nous pouvons étudier et intégrer à votre projet. Les références précises sont communiquées selon le besoin et la disponibilité du catalogue.</p></div>
        <div className="product-grid">{products.map(({icon: Icon, tag, title, text}, i) => <article className="product-card" key={title}><div className={'product-art art-' + (i + 1)}><span className="product-art-grid"/><Icon/><small>IA / CONNECTED SYSTEMS</small></div><div className="product-content"><span className="product-tag">{tag}</span><h3>{title}</h3><p>{text}</p><a href="#devis">Demander les informations <ArrowRight size={15}/></a></div></article>)}</div>
      </section>

      <section className="dark-section section" id="solutions"><div className="section-heading"><div><span className="eyebrow">SOLUTIONS INTÉGRÉES</span><h2>Votre flotte. Notre technologie.<br/>Votre tranquillité.</h2></div><p>De la géolocalisation en temps réel à la sécurité, au carburant et aux rapports d’exploitation, disposez d’une vision globale de votre parc automobile.</p></div><div className="solution-grid">{solutions.map(({icon: Icon, title, text}, i) => <article className="solution-card" key={title}><div className="card-top"><span className="icon-box"><Icon/></span><span className="card-number">0{i + 1}</span></div><h3>{title}</h3><p>{text}</p><a href="#devis">Étudier cette solution <ArrowRight size={15}/></a></article>)}</div></section>

      <section className="sector-section section" id="secteurs"><div className="section-heading"><div><span className="eyebrow blue">SECTEURS D’ACTIVITÉ</span><h2>Des environnements différents.<br/>Des enjeux bien réels.</h2></div><p>Nos solutions s’adaptent aux réalités des secteurs du transport, des mines, de la construction, des citernes, des entreprises et des organisations de services.</p></div><div className="sector-grid">{sectors.map(({icon: Icon, name, desc}, i) => <article key={name}><span className="sector-index">0{i + 1}</span><Icon/><h3>{name}</h3><p>{desc}</p><a href="#devis">Parler de votre activité <ArrowRight size={15}/></a></article>)}</div></section>

      <section className="feature-band"><div className="feature-graphic"><div className="feature-ring ring-one"/><div className="feature-ring ring-two"/><div className="feature-core"><Network/><b>CONNECTED<br/>OPERATIONS</b></div><span className="feature-node node-one"><MapPin/></span><span className="feature-node node-two"><Video/></span><span className="feature-node node-three"><Activity/></span></div><div className="feature-copy"><span className="eyebrow">AU-DELÀ DE LA LOCALISATION</span><h2>Faire parler les données pour mieux agir.</h2><p>La télématique permet de rapprocher les informations des véhicules, les événements et les usages. L’objectif : aider vos équipes à identifier les situations importantes et à prendre des décisions plus éclairées.</p><a className="button light-button" href="#devis">Discuter de votre projet <ArrowRight size={17}/></a></div></section>

      <section className="usecases section" id="cas-usage"><div className="section-heading"><div><span className="eyebrow blue">APPLICATIONS CONCRÈTES</span><h2>Des réponses aux défis<br/>du quotidien opérationnel.</h2></div><p>Exemples de scénarios pouvant être étudiés avec les solutions GPS, télématiques et vidéo. Ils illustrent des usages possibles et ne constituent pas des références clients publiées.</p></div><div className="usecase-grid"><article><div className="usecase-visual usecase-truck"><Truck/><span>TRANSPORT & LOGISTIQUE</span></div><div><small>SCÉNARIO 01</small><h3>Suivre une flotte de livraison</h3><p>Visualiser les positions, consulter les trajets et mieux coordonner les déplacements des véhicules.</p><a href="#devis">Étudier ce scénario <ArrowRight size={15}/></a></div></article><article><div className="usecase-visual usecase-mine"><Pickaxe/><span>MINES & INDUSTRIES</span></div><div><small>SCÉNARIO 02</small><h3>Superviser les équipements sur site</h3><p>Améliorer la visibilité sur les engins et les actifs mobiles utilisés dans les zones d’exploitation.</p><a href="#devis">Étudier ce scénario <ArrowRight size={15}/></a></div></article><article><div className="usecase-visual usecase-video"><Video/><span>SÉCURITÉ & VIDÉO</span></div><div><small>SCÉNARIO 03</small><h3>Renforcer la surveillance embarquée</h3><p>Associer la vidéo aux informations de déplacement pour documenter certains événements.</p><a href="#devis">Étudier ce scénario <ArrowRight size={15}/></a></div></article></div></section>

      <section className="expertise section" id="expertise"><div className="section-heading"><div><span className="eyebrow blue">NOTRE MÉTHODE</span><h2>Un accompagnement<br/>structuré, étape par étape.</h2></div><p>Nous assurons l’installation, la configuration, la formation, la maintenance et le suivi technique pour accompagner vos équipes.</p></div><div className="steps-grid">{benefits.map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="expertise-services"><span><Wrench/> Installation & configuration</span><span><Headphones/> Assistance & accompagnement</span><span><Zap/> Paramétrage des alertes</span><span><FileText/> Conseils & documentation</span></div></section>

      <section className="insight-section section" id="ressources"><div className="section-heading"><div><span className="eyebrow blue">CENTRE DE CONNAISSANCES</span><h2>Comprendre les technologies<br/>qui transforment la mobilité.</h2></div><p>Quelques thèmes essentiels pour préparer votre projet de géolocalisation et de gestion de flotte.</p></div><div className="insight-grid"><article className="insight-feature"><div className="insight-art insight-art-main"><Route/><span>FLEET MANAGEMENT</span></div><div className="insight-copy"><span>GUIDE PRATIQUE · 01</span><h3>Gestion de flotte : quelles informations suivre au quotidien ?</h3><p>Position, trajets, arrêts, utilisation et alertes : les principaux indicateurs à considérer pour organiser le suivi de vos véhicules.</p><a href="#devis">Échanger avec notre équipe <ArrowRight size={15}/></a></div></article><article><div className="insight-art insight-art-video"><Video/><span>VIDEO TELEMATICS</span></div><div className="insight-copy"><span>TECHNOLOGIE · 02</span><h3>Quel rôle pour la vidéo dans la sécurité des véhicules ?</h3><p>Comprendre les usages possibles de la vidéosurveillance embarquée.</p><a href="#devis">En savoir plus <ArrowRight size={15}/></a></div></article><article><div className="insight-art insight-art-gps"><Signal/><span>GPS & IOT</span></div><div className="insight-copy"><span>ESSENTIEL · 03</span><h3>GPS et télématique : quelle différence ?</h3><p>Deux notions complémentaires pour mieux comprendre les solutions connectées.</p><a href="#devis">En savoir plus <ArrowRight size={15}/></a></div></article></div><p className="editorial-note">Contenus éditoriaux de présentation — les ressources détaillées seront enrichies progressivement.</p></section>

      <section className="regional-section"><div><span className="eyebrow">ANCRAGE LOCAL · VISION RÉGIONALE</span><h2>Au plus près des réalités<br/>opérationnelles en RDC.</h2><p>Depuis Kinshasa, Impact Africa Group développe une approche tournée vers les besoins des entreprises et organisations qui opèrent en République démocratique du Congo et souhaitent mieux connecter leurs activités.</p><a className="button primary" href="#devis">Contacter notre équipe <ArrowRight size={17}/></a></div><div className="regional-visual"><div className="africa-lines"/><div className="regional-orbit"/><div className="regional-pin"><MapPin/><span>KINSHASA</span></div><small>RÉPUBLIQUE DÉMOCRATIQUE DU CONGO</small></div></section>

      <section className="partners-section section" id="partenaires"><div className="section-heading"><div><span className="eyebrow blue">ÉCOSYSTÈME TECHNOLOGIQUE</span><h2>Nos partenaires<br/>technologiques.</h2></div><p>Les marques et partenaires seront présentés ici à partir de leurs logos officiels fournis par votre équipe.</p></div><div className="partner-logo-pending"><span>Emplacements des logos partenaires</span><small>Logos à intégrer après réception de vos fichiers</small></div></section>

      <section className="quote section" id="devis"><div><span className="eyebrow blue">PARLONS DE VOTRE PROJET</span><h2>Quelle solution pour vos véhicules et vos actifs ?</h2><p>Présentez-nous votre besoin. Notre équipe pourra étudier votre contexte et vous orienter vers les options pertinentes.</p><div className="quote-assurance"><CheckCircle2/> Demande sans engagement</div><div className="quote-assurance"><CheckCircle2/> Étude selon votre activité</div><div className="quote-assurance"><CheckCircle2/> Échange avec notre équipe</div></div>
        <form className="quote-form" onSubmit={submit}>
          <div className="form-title"><b>Demander mon devis</b><span>Étape {formStep} sur 3 · Les champs marqués * sont obligatoires.</span><div className="form-progress"><i style={{width: (formStep / 3 * 100) + '%'}}/></div></div>
          <div hidden={formStep !== 1} className="form-step"><h3>1. Vos coordonnées</h3><label>Nom complet *<input name="Nom" required placeholder="Votre nom"/></label><label>Entreprise<input name="Entreprise" placeholder="Nom de votre organisation"/></label><label>Téléphone *<input name="Téléphone" required type="tel" placeholder="+243 ..."/></label><label>E-mail<input name="E-mail" type="email" placeholder="nom@entreprise.com"/></label><label className="form-full">Comment préférez-vous être contacté ?<select name="Contact préféré" defaultValue="WhatsApp"><option>Appel</option><option>WhatsApp</option><option>E-mail</option></select></label></div>
          <div hidden={formStep !== 2} className="form-step"><h3>2. Votre flotte ou vos équipements</h3><label>Type de besoin<select name="Type de besoin" defaultValue="Suivi de flotte"><option>Suivi de véhicules</option><option>Suivi de flotte</option><option>Antivol / immobilisation</option><option>Suivi de remorques / engins</option><option>Gestion du carburant</option><option>Autre</option></select></label><label>Nombre de véhicules / équipements<input name="Nombre de véhicules" type="number" min="1" placeholder="Ex. 25"/></label><fieldset className="form-full"><legend>Types de véhicules</legend>{['Voitures','Camions','Motos','Engins de chantier','Bus','Autre'].map(x=><label className="check-option" key={x}><input type="checkbox" name="Types de véhicules" value={x}/>{x}</label>)}</fieldset><label>Secteur d’activité<select name="Secteur" defaultValue=""><option value="">Choisir un secteur</option><option>Transport</option><option>BTP</option><option>Logistique</option><option>Location</option><option>Mines & industries</option><option>ONG & services</option><option>Particulier</option><option>Autre</option></select></label><label>Matériel déjà installé ?<select name="Matériel déjà installé" defaultValue="Non"><option>Oui</option><option>Non</option></select></label></div>
          <div hidden={formStep !== 3} className="form-step"><h3>3. Vos besoins spécifiques</h3><fieldset className="form-full"><legend>Fonctionnalités souhaitées</legend>{['Géolocalisation en temps réel','Historique des trajets','Alertes (vitesse, zone, arrêt)','Capteur carburant','Coupure moteur à distance','Caméra / dashcam','Identification conducteur','Rapports et statistiques'].map(x=><label className="check-option" key={x}><input type="checkbox" name="Besoins spécifiques" value={x}/>{x}</label>)}</fieldset><label>Installation souhaitée<select name="Installation" defaultValue="Par vos techniciens"><option>Par vos techniciens</option><option>Installation autonome</option></select></label><label>Ville / zone d’installation<input name="Zone d’installation" placeholder="Ville, commune ou site"/></label><label>Délai souhaité<select name="Délai" defaultValue="Sous 1 mois"><option>Urgent</option><option>Sous 1 mois</option><option>Plus tard</option></select></label><label>Budget approximatif (facultatif)<input name="Budget" placeholder="Votre budget"/></label><label className="form-full">Autres précisions<textarea name="Message" rows="3" placeholder="Décrivez vos objectifs ou contraintes particulières..."/></label></div>
          <div className="form-navigation">{formStep > 1 && <button className="button ghost" type="button" onClick={()=>setFormStep(s=>s-1)}>Retour</button>}{formStep < 3 ? <button className="button primary" type="button" onClick={()=>{const section=document.querySelector('.form-step');const required=section?.querySelectorAll('[required]')||[];if([...required].every(field=>field.reportValidity()))setFormStep(s=>s+1)}}>Continuer <ArrowRight size={17}/></button> : <button className="button primary" type="submit">Demander mon devis <ArrowRight size={17}/></button>}</div>
          <small className="form-note">Votre demande prépare un e-mail sur votre appareil. La réception automatisée côté serveur reste à configurer avant la mise en production.</small>{sent && <span className="form-note">Votre application e-mail devrait s’ouvrir si elle est configurée sur votre appareil.</span>}
        </form>
      </section>
    </main>
    <footer className="footer"><div className="footer-main"><div className="footer-brand"><img src="/images/impact-africa-logo.svg" alt="Impact Africa Group"/><p>GPS, télématique, gestion de flotte et vidéosurveillance au service des opérations.</p><span className="footer-location"><MapPin/> Kinshasa, RDC</span></div><div className="footer-contact"><b>CONTACT</b><a href="tel:+243802293667"><Phone/> +243 802 293 667</a><a href="mailto:impactgroupafrica@gmail.com"><Mail/> impactgroupafrica@gmail.com</a><span><Clock3/> Sur rendez-vous</span></div><div className="footer-links"><b>EXPLORER</b>{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div className="footer-links"><b>NOS DOMAINES</b><a href="#solutions">Géolocalisation GPS</a><a href="#solutions">Télématique</a><a href="#solutions">Gestion de flotte</a><a href="#solutions">Vidéosurveillance</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Impact Africa Group SARL. Tous droits réservés.</span><span>GPS · Télématique · Fleet Management · Video</span><span className="agency-credit">Site conçu et réalisé par <a href="https://abegem.netlify.app/" target="_blank" rel="noreferrer"><strong>ABEGEM</strong></a> — Make it Possible.</span></div></footer>
  </>
}
export default App
