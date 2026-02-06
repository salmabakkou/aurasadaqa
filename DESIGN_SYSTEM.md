# 🎨 Aura Sadaqa - Design System
## Palette Luxe Bleu Nuit (Midnight Blue Luxury)

---

## 🌙 Couleurs Principales

### Bleu Nuit (Midnight Blue Spectrum)
```css
--color-midnight-blue: #0A1929    /* Background principal - Bleu nuit profond */
--color-deep-navy: #132F4C        /* Background secondaire - Navy profond */
--color-royal-blue: #1E3A5F       /* Accents et dégradés - Bleu royal */
```

### Violet Luxe (Luxury Purple)
```css
--color-luxe-purple: #6B46C1      /* Accents interactifs - Violet luxe */
--color-deep-purple: #4B0082      /* Boutons utilisateur - Violet profond (Indigo) */
```

### Or & Crème (Gold & Cream)
```css
--color-gold: #D4AF37             /* Or principal - Accents premium */
--color-gold-light: #FFD700       /* Or clair - Highlights */
--color-cream: #FFF8E7            /* Texte principal - Crème */
--color-pearl: #F8F6F0            /* Texte secondaire - Perle */
```

### Touches Marocaines (Moroccan Touch)
```css
--color-maroc-red: #C41E3A        /* Rouge marocain - Accents d'urgence */
--color-maroc-emerald: #2F9BA6    /* Émeraude - Accents de succès */
```

---

## 📐 Système d'Espacement

```css
--spacing-section: 8rem    /* 128px - Espacement entre sections */
--spacing-element: 3rem    /* 48px - Espacement entre éléments */
```

### Règles d'espacement:
- **Entre sections**: Minimum 8rem (128px)
- **Entre éléments**: Minimum 3rem (48px)
- **Padding conteneurs**: 5-6rem (80-96px)
- **Gap grilles**: 10-12 (2.5-3rem)

---

## 🎭 Composants Clés

### Glass Card
```css
.glass-card {
    background: linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.4) 100%);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(212, 175, 55, 0.25);
    box-shadow: 0 20px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -10px rgba(212, 175, 55, 0.1);
}
```

### Premium Button
```css
.premium-button {
    background: linear-gradient(135deg, #D4AF37 0%, #FFD700 100%);
    color: #0A1929;
    border-radius: 1rem;
    box-shadow: 0 10px 40px -5px rgba(212, 175, 55, 0.4), 0 0 20px rgba(212, 175, 55, 0.2);
}

.premium-button:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 20px 60px -10px rgba(212, 175, 55, 0.6), 0 0 40px rgba(212, 175, 55, 0.3);
}
```

### Gold Gradient Text
```css
.gold-gradient-text {
    background-image: linear-gradient(135deg, #FFD700 0%, #D4AF37 50%, #FFD700 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 3s ease-in-out infinite;
}
```

---

## 🌟 Ombres (Shadows)

### Shadow Gold
```css
box-shadow: 0 10px 40px -5px rgba(212, 175, 55, 0.4);
```

### Shadow Luxe
```css
box-shadow: 
    0 20px 60px -15px rgba(0, 0, 0, 0.7),
    0 0 40px -10px rgba(107, 70, 193, 0.2);
```

### Shadow Midnight
```css
box-shadow: 
    0 30px 80px -20px rgba(10, 25, 41, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
```

---

## ✨ Animations

### Float
```css
@keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-12px) rotate(2deg); }
    66% { transform: translateY(-6px) rotate(-2deg); }
}
```

### Pulse Glow
```css
@keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); }
    50% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.6); }
}
```

### Shimmer
```css
@keyframes shimmer {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}
```

---

## 🎨 Dégradés (Gradients)

### Background Principal
```css
background: linear-gradient(135deg, #0A1929 0%, #132F4C 50%, #1E3A5F 100%);
background-attachment: fixed;
```

### Bouton Or
```css
background: linear-gradient(135deg, #D4AF37 0%, #FFD700 100%);
```

### Bouton Violet
```css
background: linear-gradient(to-br, #6B46C1 0%, #4B0082 100%);
```

### Glass Card
```css
background: linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.4) 100%);
```

---

## 📝 Typographie

### Polices
- **Headings**: Amiri (serif) - Élégant et raffiné
- **Body**: Inter (sans-serif) - Moderne et lisible
- **Accent**: Cinzel (serif) - Luxe et sophistiqué

### Tailles
```css
h1: text-4xl à text-9xl (2.25rem - 8rem)
h2: text-3xl à text-6xl (1.875rem - 3.75rem)
h3: text-2xl à text-3xl (1.5rem - 1.875rem)
Body: text-sm à text-base (0.875rem - 1rem)
Small: text-xs à text-[10px] (0.75rem - 10px)
```

### Couleurs de texte
- **Principal**: #FFF8E7 (Cream)
- **Secondaire**: #FFF8E7/70 (Cream 70%)
- **Tertiaire**: #FFF8E7/50 (Cream 50%)
- **Accent**: #D4AF37 (Gold)

---

## 🎯 Principes de Design

### 1. Luxe & Simplicité
- Espaces généreux entre les éléments
- Animations subtiles et fluides
- Dégradés sophistiqués
- Bordures fines et élégantes

### 2. Hiérarchie Visuelle
- Utiliser les tailles de police pour créer de la hiérarchie
- Espacements cohérents (système 8rem/3rem)
- Contraste élevé pour la lisibilité
- Ombres pour la profondeur

### 3. Identité Unique
- Palette bleu nuit distinctive
- Touches d'or pour le premium
- Violet pour les interactions
- Motifs marocains subtils

### 4. Cohérence
- Utiliser les classes utilitaires définies
- Respecter le système d'espacement
- Appliquer les animations de manière cohérente
- Maintenir les proportions

---

## 🔧 Utilisation

### Exemple de Section
```tsx
<section className="section-spacing px-6">
  <div className="glass-card rounded-[3rem] p-12">
    <h2 className="gold-gradient-text text-5xl mb-8">Titre</h2>
    <p className="text-[#FFF8E7]/70 text-lg">Contenu...</p>
  </div>
</section>
```

### Exemple de Bouton
```tsx
<button className="premium-button px-8 py-4 text-lg">
  Action
</button>
```

### Exemple de Card Interactive
```tsx
<div className="glass-card rounded-2xl p-6 hover:shadow-gold transition-all duration-300">
  <div className="animate-float">
    {/* Contenu */}
  </div>
</div>
```

---

## ✅ Checklist Design

Avant de publier une page, vérifier:

- [ ] Espacement entre sections: minimum 8rem
- [ ] Espacement entre éléments: minimum 3rem
- [ ] Palette de couleurs respectée (bleu nuit + or)
- [ ] Animations subtiles et fluides
- [ ] Ombres appropriées (gold, luxe, ou midnight)
- [ ] Typographie cohérente (Amiri pour titres, Inter pour corps)
- [ ] Bordures arrondies (rounded-2xl à rounded-[3rem])
- [ ] Contraste suffisant pour la lisibilité
- [ ] Dégradés utilisés pour la profondeur
- [ ] Effets hover sur les éléments interactifs

---

**Dernière mise à jour**: 2026-02-06
**Version**: 2.0 - Midnight Blue Luxury Edition
