# CLOTH STUDIO — Modern Fashion Storefront & Custom Shopify Theme

An editorial, high-performance e-commerce storefront and custom animated Shopify theme engineered for contemporary streetwear and elevated basics.

---

## 🌟 Overview

- **Brand**: CLOTH STUDIO (Independent apparel label based in London & Portugal)
- **Aesthetics**: Understated luxury streetwear, warm studio neutrals, minimal proportions, and Swiss-style typography.
- **Tech Stack**: Shopify Liquid, Vanilla JavaScript, HTML5, Modular CSS. Zero heavy animation libraries.

---

## 📁 Repository Structure

```
├── assets/                 # Custom CSS & Vanilla JS animation engine
│   ├── custom-animations.js  # IntersectionObserver scroll reveals & parallax
│   └── custom-theme.css      # Design tokens, layouts & components
├── layout/                 # Theme master layouts (theme.liquid)
├── sections/               # Modular Shopify sections (Hero, Featured Collection, Story, Product, etc.)
├── templates/              # JSON-based Shopify OS 2.0 templates
├── snippets/               # Reusable Liquid snippets
├── config/                 # Shopify theme settings & schema
└── standalone-web-app/     # Standalone pitch demo (runnable directly in browser)
```

---

## ⚡ Key Features

- **Custom Scroll Animations**: Lightweight `IntersectionObserver` scroll-triggered fade-in and slide-up with 90ms staggered product reveals.
- **Hero Parallax**: Passive `requestAnimationFrame` banner parallax.
- **Dynamic Product Page**: Interactive size selector pills, gallery switcher, and coordinated outfit recommendations.
- **Dual Image Hover**: Seamless secondary angle transitions on product cards.
- **Native Checkout Compatible**: Engineered to preserve Shopify's native cart and checkout flow.
- **Standalone Pitch App**: Contains an interactive client pitch demo with slide-over cart drawer, promo code validation, and a simulated 3-step checkout with celebration confetti.

---

## 🚀 Getting Started

### Option 1: Run with Shopify CLI
```bash
# Start local theme development server
npx @shopify/cli theme dev --store your-store.myshopify.com

# Push directly to your Shopify store
npx @shopify/cli theme push --store your-store.myshopify.com
```

### Option 2: Upload ZIP to Shopify Admin
1. Download `cloth-apparel-theme.zip`.
2. Go to **Shopify Admin** → **Online Store** → **Themes** → **Upload zip file**.

### Option 3: Preview the Standalone Pitch App
Open `standalone-web-app/cloth-apparel/index.html` directly in any web browser.

---

## 📜 License
MIT License. Created by [Tayyab Anjum](https://github.com/tayyab-anjum).
