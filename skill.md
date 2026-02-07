# Brief de design UX/UI PREMIUM - Finova Cabinet Comptable

## 🎨 Identité visuelle

**Palette de couleurs:**
- **Primaire:** Vert turquoise #2ecc71 (remplace le violet)
- **Secondaire:** Vert clair #E8FFF3 (remplace le mauve clair) - backgrounds des sections
- **Accent:** Turquoise foncé #1abc9c
- **Noir:** #1A1A1A pour les titres
- **Gris foncé:** #4A4A4A pour le texte body
- **Blanc:** #FFFFFF pour les cards et alternance

**Typographie:**
- **Titres:** Police sans-serif moderne, grasse (Inter/Poppins)
  - H1: ~48-56px, font-weight 700
  - H2: ~36-42px, font-weight 700
  - Body: 16-18px, font-weight 400, line-height 1.6
- **Accent:** Le mot "innovantes" dans le H1 est en vert turquoise

**Logo:**
- Icône géométrique verte (forme de flux/personne dynamique fournie)
- Texte "Finova" noir à droite
- Baseline: "Solutions comptables & fiscales" en petit

---

## 📐 Structure complète de la page

### **HEADER (sticky)**

**Background:** blanc, shadow légère au scroll

**Layout:**
```
[Logo Finova] -------- [Navigation] -------- [Contact + CTA]
```

**Navigation centre:**
- Accueil
- Services
- À propos
- Projets réalisés
- Contact

**Droite:**
- Icône téléphone + "06 68 03 52 01" (vert, pas de fond)
- Bouton "Prendre rendez-vous" (vert avec icône calendrier)

---

### **SECTION HERO**

**Layout:** 50/50 split - texte gauche, illustration droite

**Contenu gauche:**
```
[Petit badge vert] 💼 Cabinet Expert-Comptable

H1: "Transformez le chaos de votre 
    comptabilité en un système qui 
    travaille pour vous"
    
[Le mot "chaos" en vert turquoise #2ecc71]

Sous-titre (gris foncé):
"Finova vous aide à optimiser, automatiser et structurer 
vos processus pour créer une organisation fluide, 
intelligente et prête à croître."

[2 CTAs horizontaux]
  - Primaire: "Prendre rendez-vous" (vert, icône calendrier)
  - Secondaire: "Voir comment on travaille" (texte vert, pas de fond)

[3 stats en ligne avec icônes]
📊 +200 Clients satisfaits | 💼 6 Services | ⚡ Experts dédiés
```

**Illustration droite:**
- Schéma de workflow chaotique (documents, factures éparpillés)
- Transformation vers système organisé (grid d'icônes vertes: comptabilité, fiscalité, finance)
- Style: line art minimaliste avec touches de vert turquoise

---

### **SECTION "AVANT : DÉSORDRE INVISIBLE"**

**Background:** Vert clair (#E8FFF3)

**Titre centré:**
```
H2: "Avant : désordre invisible."
Sous-titre: "Chaque dirigeant connaît ce chaos : fiches dispersées, 
outils mal utilisés, tâches répétitives. Finova transforme 
tout cela en un système clair."
```

**Layout:** Card centrale blanche avec shadow, split 50/50

**Côté gauche (Problèmes):**
```
[Icône] Documents désorganisés (line art)

❌ Suivis manuels
❌ Déclarations fiscales stressantes
❌ Outils comptables mal exploités
❌ Informations financières introuvables
❌ Décisions à l'aveugle
```

**Côté droit (Solutions avec Finova):**
```
[Icône] Workflow connecté (nodes avec checkmarks verts)

✓ Processus comptables fluides
✓ Automatisation intelligente
✓ Outils optimisés (SIMPL, DAMANCOM)
✓ Données disponibles instantanément
✓ Décisions éclairées
```

**Style:**
- Card blanche, border-radius 20px
- Shadow douce: 0 8px 40px rgba(0,0,0,0.08)
- Padding interne: 60px

---

### **SECTION "TROIS LEVIERS"**

**Background:** Blanc

**Titre centré:**
```
H2: "Trois leviers pour transformer votre organisation."
```

**Layout:** 3 colonnes égales avec cards

**Card 1 - Optimiser:**
```
[Icône] Puzzle + flèches (style line art vert)

H3: "Optimiser"

Description:
"Finova restructure vos processus, clarifie vos 
méthodes de travail et maximise vos outils existants 
pour une comptabilité sans friction."
```

**Card 2 - Automatiser:**
```
[Icône] Engrenages connectés (style line art vert)

H3: "Automatiser"

Description:
"On automatise vos tâches répétitives, vos flux 
administratifs et transfère gain de temps en décisions 
stratégiques pour booster votre croissance."
```

**Card 3 - Créer:**
```
[Icône] Graphique de croissance (style line art vert)

H3: "Créer"

Description:
"On développe des outils sur mesure et des applications 
web ou mobile pour transformer votre performance 
à notre environnement."
```

**Style cards:**
- Background: blanc
- Border: 1px solid #E0E0E0
- Border-radius: 16px
- Padding: 40px
- Spacing: 32px entre cards
- Hover: translateY(-4px) + shadow forte + border verte

**CTA centré dessous:**
"Découvrez nos services →" (vert avec flèche)

---

### **SECTION NOS SERVICES**

**Background:** Vert clair (#E8FFF3)

**Titre:**
```
H2: "Nos Services"
Sous-titre: "Une gamme complète de services comptables 
et de gestion financière pour répondre à tous vos besoins"
```

**Layout:** Grid 2x3 (6 services en cards)

**Template de card service:**
```
[Badge circulaire vert] 01

H3: "Création de société"

Description:
"Création de société ou personne physique (RC). 
Accompagnement complet dans toutes les démarches 
administratives et juridiques."

[Lien] En savoir plus →
```

**Les 6 services:**
1. **Création de société** - Accompagnement RC et démarches
2. **Financements et subventions** - Aide obtention financements
3. **Dissolution de société** - Procédures complètes
4. **Étude de projet** - Plaquettes professionnelles
5. **Suivi comptable & déclarations** - SIMPL, DAMANCOM, tenue livres
6. **Analyse d'entreprise** - Analyse financière et conseils stratégiques

**Style cards:**
- Background: blanc
- Border-radius: 16px
- Padding: 36px
- Badge numéro: cercle vert 56px, texte blanc, font-weight 700
- Hover: élévation shadow + border verte subtile

---

### **SECTION PORTFOLIO / PROJETS RÉALISÉS**

**Background:** Blanc

**Titre:**
```
H2: "Ils ont déjà transformé leur organisation."
```

**Layout:** Carrousel horizontal de project cards

**Chaque card:**
```
[Image/Screenshot projet en haut]

[Badge client] DÉFAUTS | [Tag] B2B-2C | [Date] JAN 2025

H3: "Accompagnement d'une entreprise B2B2C 
    dans sa structuration comptable"

Description courte (3 lignes):
"Accompagnement dans la création de société, 
mise en place du suivi comptable automatisé 
et optimisation fiscale. Résultat: +40% temps gagné."

[Lien] Voir le projet →
```

**Style cards:**
- Background: blanc
- Border-radius: 12px
- Shadow: 0 4px 20px rgba(0,0,0,0.06)
- Image top: border-radius 12px 12px 0 0
- Padding: 0 (image) + 28px (contenu)
- Hover: translateY(-6px) + shadow forte

**Navigation:** Flèches gauche/droite en haut à droite

---

### **SECTION "POURQUOI CHOISIR FINOVA"**

**Background:** Vert clair (#E8FFF3)

**Layout:** Split - texte gauche (50%), 3 avantages droite (50%)

**Gauche:**
```
H2: "Pourquoi travailler avec 
    Finova Solutions ?"

Description:
"Parce que nous ne sommes pas juste des consultants 
ou des développeurs. Nous sommes des architectes de 
votre performance."

[Illustration centrale]
3 cercles connectés: 
- FINOVA (vert)
- CLIENT (vous au centre)
- EXPERTISE (réseau)

Style: nodes connectés avec lignes vertes
```

**Droite - 3 blocks verticaux:**

**Block 1:**
```
[Icône ronde verte] 🎯

H3: "Une compréhension 360"

Description:
"Finova Solutions s'est ce que fin assurer pas 
juste compatibilité, systèmes, solutions et 
technologies idéales."
```

**Block 2:**
```
[Icône ronde verte] 🛠️

H3: "Expertise comptable complète"

Description:
"On fait mieux que ce que vous avez déjà. 
Le besoin de tout réinventer: vos besoins sont 
couverts instantanément."
```

**Block 3:**
```
[Icône ronde verte] 👥

H3: "Approche humaine"

Description:
"Finova Solutions crée des solutions qui fonctionnent 
vraiment pour vos équipes. Pas que sur le papier."
```

**Style blocks:**
- Spacing vertical: 32px entre chaque
- Icône: cercle 64px background vert clair, icône verte
- Padding left: 80px (pour alignement après icône)

---

### **SECTION TÉMOIGNAGES**

**Background:** Blanc

**Titre:**
```
H2: "Témoignages"
Sous-titre: "Découvrez ce que nos clients disent de 
leur expérience avec Finova"
```

**Layout:** 3 colonnes (cards témoignages)

**Card témoignage template:**
```
[5 étoiles vertes] ⭐⭐⭐⭐⭐

"Finova a complètement transformé notre gestion 
comptable. Gain de temps incroyable et conseils 
toujours pertinents. Une équipe professionnelle 
et réactive."

[Avatar] Mohammed El Amrani
         Directeur | TechStart Morocco
```

**Style cards:**
- Background: blanc
- Border: 1px solid #E8FFF3
- Border-radius: 16px
- Padding: 32px
- Quote icon en background (vert très clair)

---

### **SECTION PROCESSUS DE TRAVAIL**

**Background:** Vert clair (#E8FFF3)

**Titre:**
```
H2: "Comment nous travaillons"
Sous-titre: "Un processus simple et efficace"
```

**Layout:** 4 étapes horizontales connectées par ligne verte

**Étape 1:**
```
[Cercle vert numéro] 1
[Icône] 📞

H3: "Contact initial"

Description:
"Appelez-nous ou remplissez le formulaire. 
Première consultation gratuite."
```

**Étape 2:**
```
[Cercle vert numéro] 2
[Icône] 🔍

H3: "Analyse de vos besoins"

Description:
"Nous analysons votre situation et identifions 
les opportunités d'optimisation."
```

**Étape 3:**
```
[Cercle vert numéro] 3
[Icône] 💡

H3: "Proposition sur mesure"

Description:
"Nous élaborons une solution adaptée avec 
tarification transparente."
```

**Étape 4:**
```
[Cercle vert numéro] 4
[Icône] 🚀

H3: "Accompagnement continu"

Description:
"Mise en œuvre et suivi régulier pour garantir 
votre succès."
```

**Design:**
- Ligne verte continue entre les cercles (4px height)
- Animation au scroll (apparition progressive de gauche à droite)
- Cercles: 80px diameter, background vert, texte blanc
- Responsive: stack vertical sur mobile

---

### **SECTION CTA FINALE**

**Background:** Dégradé vert subtil

**Centré:**
```
H2: "Prêt à transformer votre entreprise ?"

Sous-titre:
"Parlons de vos défis, explorons vos opportunités 
et voyons comment vos processus peuvent travailler 
pour vous."

[CTA large] Prendre rendez-vous
(Bouton vert large avec icône calendrier)

[Coordonnées en ligne]
📞 05 38 45 20 57  |  📱 06 68 03 52 01  |  💬 WhatsApp
```

**Style:**
- Background: linear-gradient(135deg, #E8FFF3, #FFFFFF)
- Padding vertical: 100px
- CTA: extra large (20px 60px), font-size 18px

---

### **SECTION CONTACT**

**Background:** Blanc

**Layout:** 60% formulaire gauche / 40% infos droite

**Formulaire gauche:**
```
H2: "Contactez Finova"
Sous-titre: "Remplissez le formulaire, nous vous 
recontacterons sous 24h"

[Champs avec style moderne]
- Nom complet *
- Email professionnel *
- Téléphone *
- Type de service (dropdown avec les 6 services)
- Message / Décrivez votre projet *

[Checkbox]
☐ J'accepte d'être contacté par Finova

[Bouton] Envoyer le message
(Vert plein, large)

Texte légal: "En soumettant ce formulaire, vous 
acceptez notre politique de confidentialité."
```

**Style formulaire:**
- Inputs: border 1px solid #E0E0E0, border-radius 8px
- Focus: border verte, shadow verte subtile
- Placeholder: gris clair
- Labels: font-weight 600

**Infos droite:**
```
H3: "Nos coordonnées"

[Card avec fond vert très clair]

📍 Adresse:
   [Votre adresse Tanger]
   Tanger, Maroc

📞 Téléphone fixe:
   05 38 45 20 57

📱 Mobile / WhatsApp:
   06 68 03 52 01
   [Bouton vert] Discuter maintenant

📧 Email:
   contact@finova.ma
   info@rouguitech.com

🕐 Horaires d'ouverture:
   Lundi - Vendredi: 9h - 18h
   Samedi: 9h - 13h
   Dimanche: Fermé

[Réseaux sociaux]
LinkedIn | Facebook | WhatsApp
```

---

### **FOOTER**

**Background:** Noir (#1A1A1A)
**Texte:** Blanc / Gris clair (#B0B0B0)

**Layout:** 4 colonnes

**Colonne 1 - Branding:**
```
[Logo Finova blanc/vert]

Tagline:
"Transformez le chaos de votre entreprise en 
un système qui travaille pour vous."

📍 Tanger, Maroc
📧 info@finova.ma

[Réseaux sociaux avec icônes vertes]
LinkedIn | Facebook | WhatsApp
```

**Colonne 2 - Navigation:**
```
Liens rapides
───────────
→ Accueil
→ Services
→ À propos
→ Projets réalisés
→ Blog
→ Contact
```

**Colonne 3 - Services:**
```
Nos services
───────────
→ Création de société
→ Financements & subventions
→ Dissolution société
→ Étude de projet
→ Suivi comptable
→ Analyse entreprise
```

**Colonne 4 - Contact:**
```
Contactez-nous
───────────
📞 05 38 45 20 57
📱 06 68 03 52 01

💬 WhatsApp
[Bouton vert] Discuter

📧 contact@finova.ma
```

**Bottom bar:**
```
────────────────────────────────────────────────
© 2024 Finova - Tous droits réservés | Développé par ROUGUITECH

Mentions légales | Politique de confidentialité | 
CGU | Cookies | Plan du site
```

**Style bottom:**
- Border-top: 1px solid #2A2A2A
- Padding: 24px 0
- Font-size: 14px
- Couleur texte: #6C757D

---

## 🎯 Composants réutilisables

### **Boutons**

**Primary (vert):**
```css
background: linear-gradient(135deg, #2ecc71, #1abc9c);
color: white;
padding: 14px 28px;
border-radius: 8px;
font-weight: 600;
font-size: 16px;
box-shadow: 0 4px 16px rgba(46, 204, 113, 0.25);
transition: all 0.3s ease;

hover:
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(46, 204, 113, 0.35);
```

**Secondary (outline):**
```css
background: transparent;
border: 2px solid #2ecc71;
color: #2ecc71;
padding: 12px 26px;
border-radius: 8px;
font-weight: 600;
transition: all 0.3s ease;

hover:
  background: #2ecc71;
  color: white;
```

**Tertiary (text only):**
```css
color: #2ecc71;
text-decoration: underline;
text-underline-offset: 4px;
font-weight: 600;
transition: all 0.3s ease;

hover:
  text-decoration-thickness: 2px;
```

### **Cards**

**Standard card:**
```css
background: white;
border-radius: 16px;
padding: 40px;
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
border: 1px solid transparent;
transition: all 0.3s ease;

hover:
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(46, 204, 113, 0.15);
  border-color: #2ecc71;
```

**Card avec accent vert:**
```css
background: white;
border-left: 4px solid #2ecc71;
border-radius: 12px;
padding: 32px;
box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
```

### **Badges**

**Badge numéro (services):**
```css
width: 56px;
height: 56px;
border-radius: 50%;
background: linear-gradient(135deg, #2ecc71, #1abc9c);
color: white;
font-size: 24px;
font-weight: 700;
display: flex;
align-items: center;
justify-content: center;
margin-bottom: 20px;
```

**Badge tag:**
```css
background: #E8FFF3;
color: #1abc9c;
padding: 6px 16px;
border-radius: 20px;
font-size: 13px;
font-weight: 600;
display: inline-block;
```

**Badge "NOUVEAU":**
```css
background: #2ecc71;
color: white;
padding: 4px 12px;
border-radius: 12px;
font-size: 11px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.5px;
```

### **Icônes**

**Style général:**
- Type: Line art minimaliste ou Duotone
- Couleur principale: #2ecc71
- Couleur secondaire: #1abc9c (pour duotone)
- Taille grandes icônes: 48-64px
- Taille icônes inline: 20-24px
- Stroke width: 2px
- Animation: subtle bounce au hover (translateY(-4px))

**Icônes rondes (avantages):**
```css
width: 64px;
height: 64px;
border-radius: 50%;
background: #E8FFF3;
color: #2ecc71;
display: flex;
align-items: center;
justify-content: center;
font-size: 28px;
margin-bottom: 16px;
```

### **Formulaires**

**Input/Textarea:**
```css
border: 1px solid #E0E0E0;
border-radius: 8px;
padding: 14px 18px;
font-size: 16px;
width: 100%;
transition: all 0.3s ease;

focus:
  border-color: #2ecc71;
  box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.1);
  outline: none;

placeholder:
  color: #9CA3AF;
```

**Select dropdown:**
```css
Même style que input avec:
  appearance: none;
  background-image: url('chevron-down-vert.svg');
  background-position: right 12px center;
  background-repeat: no-repeat;
  padding-right: 40px;
```

### **Spacing système**

```css
/* Sections verticales */
--section-padding: 100px 0;
--section-padding-mobile: 60px 0;

/* Cards gap */
--cards-gap: 32px;
--cards-gap-mobile: 20px;

/* Texte spacing */
--heading-margin: 24px;
--paragraph-margin: 16px;

/* Container */
--container-max: 1200px;
--container-padding: 0 24px;
```

---

## 📱 Responsive Design

### **Desktop (1200px+)**
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.grid-services {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.split-section {
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 60px;
  align-items: center;
}
```

### **Tablet (768px - 1199px)**
```css
.container {
  padding: 0 32px;
}

.grid-services {
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.split-section {
  grid-template-columns: 1fr;
  gap: 40px;
}

/* Hero stack */
.hero-illustration {
  order: -1; /* Image en premier sur tablet */
}
```

### **Mobile (<768px)**
```css
.container {
  padding: 0 20px;
}

.grid-services {
  grid-template-columns: 1fr;
  gap: 20px;
}

/* Typography mobile */
h1 { font-size: 36px; }
h2 { font-size: 28px; }
h3 { font-size: 22px; }
body { font-size: 15px; }

/* Buttons mobile */
.btn-primary {
  width: 100%;
  padding: 16px 24px;
}

/* Header mobile */
.header-nav {
  display: none; /* Burger menu */
}

/* Spacing mobile */
section {
  padding: 60px 0;
}
```

---

## ⚡ Animations & Micro-interactions

### **Scroll animations (AOS library ou Framer Motion)**

```javascript
// Fade in from bottom
.fade-up {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.fade-up.visible {
  opacity: 1;
  transform: translateY(0);
}

// Stagger children
.stagger-container > * {
  animation-delay: calc(var(--stagger-index) * 0.1s);
}
```

### **Hover effects**

**Cards:**
```css
.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(46, 204, 113, 0.2);
  border-color: #2ecc71;
}
```

**Buttons:**
```css
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(46, 204, 113, 0.35);
}

.btn:active {
  transform: translateY(0);
}
```

**Links:**
```css
.link {
  position: relative;
}

.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #2ecc71;
  transition: width 0.3s ease;
}

.link:hover::after {
  width: 100%;
}
```

### **Loading states**

**Skeleton screens:**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### **Counter animation (stats)**

```javascript
// Animer les chiffres: 0 → 200+ clients
const counter = new CountUp('stat-clients', 200, {
  duration: 2,
  useEasing: true,
  suffix: '+'
});
```

### **Processus line animation**

```css
.process-line {
  width: 0;
  height: 4px;
  background: #2ecc71;
  transition: width 1.5s ease;
}

.process-line.visible {
  width: 100%;
}
```

---

## 🔧 Technologies recommandées

**Frontend:**
- Next.js 16 (App Router)
- TailwindCSS pour styling rapide
- Framer Motion pour animations
- React Hook Form pour formulaires
- Zod pour validation

**Backend/Forms:**
- Next.js API Routes
- EmailJS ou Resend pour emails

**Performance:**
- Next/Image pour images optimisées
- WebP format pour toutes images
- Lazy loading components
- Font optimization (next/font)

**SEO:**
- Metadata Next.js
- sitemap.xml dynamique
- Schema.org markup (LocalBusiness)
- OpenGraph tags

---

## 🎨 Assets à créer

### **Illustrations**
1. Hero workflow (chaos → organisé)
2. Processus 4 étapes (icônes custom)
3. Diagramme 3 cercles (FINOVA-CLIENT-EXPERTISE)
4. Icônes services (6 icônes line art)
5. Avatar témoignages (si pas de photos réelles)

### **Icônes** (line art vert)
LUcide icons

### **Images**
- Logo Finova (SVG)
- Screenshots projets (3-4 minimum)
- Photo équipe (optionnel)
- Favicon (plusieurs tailles)
- placeholders images 
---

## 📋 Checklist finale

**Design:**
- [ ] Toutes les couleurs utilisent la palette verte
- [ ] Typography scale cohérente
- [ ] Spacing système respecté (8px base)
- [ ] Mobile-first responsive
- [ ] Contrast ratio AAA pour accessibilité

**Contenu:**
- [ ] Tous les textes Finova cabinet comptable
- [ ] 6 services détaillés
- [ ] 3+ projets portfolio
- [ ] Témoignages clients
- [ ] Coordonnées complètes

**Fonctionnel:**
- [ ] Formulaire contact opérationnel
- [ ] WhatsApp click-to-chat
- [ ] Appel téléphone mobile
- [ ] Navigation smooth scroll
- [ ] Header sticky
- [ ] Carrousel projets

**Performance:**
- [ ] Images optimisées WebP
- [ ] Lazy loading
- [ ] Lighthouse score >90
- [ ] First Contentful Paint <1.5s

**SEO:**
- [ ] Meta tags complets
- [ ] Schema markup
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Alt text toutes images

---

Ce brief complet permet de créer un site premium pour Finova avec le design moderne du template Finova Solutions adapté aux services d'un cabinet comptable professionnel. 🎨✨