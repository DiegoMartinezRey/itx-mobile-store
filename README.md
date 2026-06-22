# ITX Mobile Store

Web application for a mobile products store, built with React and Vite. Allows browsing the product catalog, viewing details, and adding items to the cart.

## Prerequisites

- Node.js >= 18
- npm or yarn

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install
```

## Environment Variables

Create a `.env` file in the project root with the following variables:

| Variable | Description | Default Value |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `https://api.ejemplo.com` |

Value:

```
VITE_API_URL=https://itx-frontend-test.onrender.com
```

> **Note:** Environment variables must start with `VITE_` to be available in client code via `import.meta.env`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run start` | Starts the development server |
| `npm run build` | Generates the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Runs ESLint across the project |
| `npm run test` | Runs tests with Vitest |

## Project Structure

```
src/
├── api/                # API communication functions
│   ├── client.js       # Base HTTP client (fetch wrapper)
│   └── products.js     # Product and cart endpoints
├── components/
│   ├── Header/         # Header with logo, cart, and breadcrumbs
│   ├── ProductDetail/  # Product detail page components
│   ├── ProductItem/    # Product card for the listing
│   └── ui/             # Shared UI components (Input)
├── context/            # React Context for global state
│   ├── CartContext.jsx          # Shopping cart state
│   └── CurrentProductContext.jsx # Current product (for breadcrumbs)
├── hooks/              # Custom hooks
│   ├── useCart.js          # Hook to access the cart
│   ├── useProductDetails.js # Hook to fetch product details
│   └── useProducts.js      # Hook to fetch product list
├── pages/              # Application pages/routes
│   ├── ProductDetails/  # Product detail page
│   └── ProductList/     # Product listing page
├── router/             # Route configuration (React Router)
├── utils/              # Utilities (in-memory cache)
├── App.jsx             # Main layout
├── index.css           # Theme and global styles (Tailwind)
└── main.jsx            # Entry point
```

## Features

- **Product listing**: Responsive grid view with product cards
- **Real-time search**: Filter by brand and model as you type
- **Product details**: Full information with storage and color options
- **Add to cart**: Variant selection with API integration
- **Breadcrumbs**: Contextual navigation showing the current route
- **Persistent cart**: Items are saved to localStorage

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router 7
- React Icons
