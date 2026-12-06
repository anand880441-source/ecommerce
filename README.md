<div align="center">
  <h1>Nova Cart</h1>
  <p><strong>A modern storefront demo for discovering products and managing a shopping cart.</strong></p>
  <p>
    Browse a MongoDB-backed catalog, search products, explore product details,
    and try the account flow in a responsive Next.js application.
  </p>
  <p>
    <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js">
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react">
    <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript">
    <img alt="MongoDB" src="https://img.shields.io/badge/Database-MongoDB-47a248?logo=mongodb">
  </p>
  <p>
    <a href="#getting-started">Run the project</a>
    &nbsp;|&nbsp;
    <a href="#api-reference">Explore the API</a>
  </p>
</div>

---

## Contents

- [Overview](#overview)
- [Project description](#project-description)
- [Features](#features)
- [Shopping flow](#shopping-flow)
- [Current scope](#current-scope)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Pages](#pages)
- [API reference](#api-reference)
- [Project structure](#project-structure)
- [Available scripts](#available-scripts)
- [Notes](#notes)

## Overview

Nova Cart is a full-stack e-commerce learning project built with the Next.js
App Router. It brings a storefront UI and a small set of server-side API routes
together in one application. MongoDB stores account and product records, while
React components provide the browsing, search, product-detail, profile, and
cart experiences.

## Project description

The project demonstrates the core foundations of an online store: a visitor
can browse a product catalog, search by product name, category, or description,
open a product page, and add products to a cart. Visitors can also register or
sign in; authenticated users can view their account details on the profile
page.

On the server, Next.js route handlers validate credentials, hash passwords,
issue a signed authentication token, and read or write MongoDB records through
Mongoose. The project is intended as a clear starting point for learning how a
storefront, API, database, and authentication flow fit together. It is not yet
a production-ready commerce platform.

## Features

| Experience | Details |
| --- | --- |
| Product discovery | Browse products, search by name/category/description, and open product details |
| Categories | See categories derived from the available product records and browse their products |
| Shopping cart | Add items, adjust quantities, remove items, and review the subtotal |
| Accounts | Register, sign in, sign out, and view the signed-in user's profile |
| Responsive UI | Store pages use a consistent layout and responsive Tailwind CSS styling |
| Server and data | Next.js route handlers connect to MongoDB through Mongoose |
| Input validation | Zod schemas validate registration and login data |

## Shopping flow

```text
Browse products -> Search or choose a category -> View product details
       -> Add to cart -> Adjust quantities and review the cart

Optional account flow: Register or sign in -> View profile -> Sign out
```

## Current scope

- The cart is held in the client-side Zustand store. It is not persisted to
  MongoDB and may reset when the page is refreshed.
- Checkout, payment processing, order creation, and inventory management are
  not implemented.
- The category page builds its list from product records. `GET /api/categories`
  is currently a placeholder and does not return category data.
- The repository does not include a product seed script; catalog pages need
  product documents in MongoDB to show items.

## Tech stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19 and Tailwind CSS 4
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT with `jose`, stored in an HTTP-only cookie
- **Password security:** `bcryptjs`
- **Forms and validation:** React Hook Form, Zod, and `@hookform/resolvers`
- **Client state and feedback:** Zustand and Sonner

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A MongoDB database (local or hosted)

### 1. Get the code and install dependencies

```bash
git clone https://github.com/anand880441-source/ecommerce.git
cd ecommerce
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
DATABASE_URL=mongodb://127.0.0.1:27017/nova-cart
JWT_SECRET=replace-this-with-a-long-random-secret
```

Use your own MongoDB connection string for `DATABASE_URL`. Set `JWT_SECRET` to
a long, private value; do not commit real credentials.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The product pages read from the `products` collection in MongoDB. Add product
documents before expecting the catalog to contain items; this project does not
currently include a seed script. See the [API reference](#api-reference) for
the product document format.

## How it fits together

| Layer | Responsibility |
| --- | --- |
| App pages and components | Render the storefront, account pages, search, product cards, and cart UI |
| Route handlers (`src/app/api`) | Handle authentication, profile, product, and category requests |
| Shared helpers (`src/lib`) | Connect to MongoDB, hash/verify passwords, sign tokens, and validate form data |
| Mongoose models (`src/models`) | Define the user and product records stored in MongoDB |
| Zustand cart store | Keep cart items and quantities in client-side state |

## Pages

| URL | Description |
| --- | --- |
| `/` | Redirects to sign-in; signed-in visitors are forwarded to the store |
| `/home` | Store landing page with links to the catalog and categories |
| `/products` | MongoDB-backed product catalog |
| `/products/[id]` | Product image, description, price, and add-to-cart action |
| `/categories` | Distinct categories derived from available products |
| `/categories/[...slug]` | Products matching the selected category |
| `/register` | Create an account |
| `/login` | Sign in to an existing account |
| `/profile` | View the signed-in user's name and email |
| `/cart` | Change quantities, remove items, and review the cart subtotal |
| `/about`, `/contact`, `/terms` | Store information and support pages |

## API reference

All endpoints are served by the Next.js application. JSON endpoints return a
JSON response; protected profile requests use the `auth-token` cookie created
when a user registers or signs in.

### Authentication and profile

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register with `name`, `email`, and `password` |
| `POST` | `/api/auth/login` | Sign in with `email` and `password` |
| `POST` | `/api/auth/logout` | Clear the authentication cookie |
| `GET` | `/api/profile` | Return the signed-in user's `id`, `name`, and `email` |

Example registration request:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

Example product creation request (send an array):

```json
[
  {
    "name": "Everyday Backpack",
    "description": "A lightweight backpack for daily use.",
    "price": 49.99,
    "category": "Accessories",
    "image": "https://example.com/backpack.jpg"
  }
]
```

Registration requires a name of at least 3 characters, a valid email address,
and a password of at least 6 characters. Login accepts the email and password.
The authentication cookie lasts 7 days.

### Products and categories

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/products` | Return all products stored in MongoDB |
| `POST` | `/api/products` | Add an array of products with `name`, `description`, `price`, `category`, and `image` |
| `GET` | `/api/products/[id]` | Return a product by MongoDB ID |
| `GET` | `/api/categories` | Category listing endpoint |
| `GET` | `/api/categories/[slug]` | Return products matching a category slug |

The current `GET /api/categories` handler is a placeholder and returns a
message rather than category records. The storefront's category page instead
derives its category list from `/api/products`. Category product filtering uses
the product's `category` field. Product creation is currently an API operation;
there is no admin product-management screen.

## Project structure

```text
src/
├── app/
│   ├── (auth)/          # Login and registration pages
│   ├── (store)/         # Store, catalog, cart, and profile pages
│   ├── (support)/       # About, contact, and terms pages
│   └── api/             # Route handlers for auth, products, categories, profile
├── components/          # Shared UI components
├── context/             # API request helpers
├── lib/                 # Database, auth, and validation helpers
├── models/              # Mongoose models
├── store/               # Zustand cart state
└── types/               # Shared TypeScript types
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Notes

- `/profile` and `/cart` are protected by the app's proxy and require an
  authentication cookie.
- Product and user data require a reachable MongoDB instance.
- Keep `.env.local` and all real secrets out of version control.
