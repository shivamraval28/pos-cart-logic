# React POS & Logic Engine 🛒

## 🚀 Project Overview
A full-featured **Point of Sale (POS)** application that simulates a modern retail checkout experience. Unlike static websites, this project focuses heavily on **State Management** and **Algorithmic Logic**, allowing users to manage a dynamic shopping cart with real-time price calculations.

**Key Technical Achievement:** Implemented a split-screen layout where the "Cart" state persists and updates instantly as users interact with the "Product" grid, utilizing complex array methods to handle updates immutably.

## 🛠 Tech Stack
* **Framework:** React.js (Vite)
* **State Management:** React Hooks (`useState`)
* **Styling:** CSS Grid & Flexbox (Split-Screen Layout)
* **Logic:** ES6+ Array Methods (`.map`, `.filter`, `.reduce`, `.find`)

## ⚡ Key Features
* **Complex State Logic:** Implemented a custom `addToCart` algorithm that checks if an item exists: if yes, it updates the quantity; if no, it pushes a new object to the array.
* **Real-Time Math:** Utilized the `.reduce()` method to calculate sub-totals and grand totals dynamically on every render.
* **Responsive Dashboard:** Designed a "Split-View" interface (similar to Square/Shopify POS) that adapts from a 2-column desktop view to a stacked mobile view using CSS Grid.
* **Visual Polish:** Implemented "Spotlight" gradients and `mix-blend-mode` to create a high-end product aesthetic.

## 📦 How to Run Locally
1. Clone the repository
2. `npm install`
3. `npm run dev`