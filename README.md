# Carve Goods

A full-stack e-commerce app with email OTP login, product browsing with search and filters, favorites, a shopping cart, and an admin dashboard. It was my first full-stack project, started as an experiment and built to learn how a frontend, API, and database work together.

**Backend repo:** [carvegoods-backend](https://github.com/EnisZekiqi/Carve-Goods-Backend)

## Features

**Shoppers**
- Email login with a one-time code (OTP) as a second step [state if the OTP is sent by real email or simulated]
- Product listing with search, category filter, min/max price, and sorting by name (A-Z) or price
- All filters live in the URL query, so filtered pages can be shared and survive a refresh
- Add products to favorites and to the cart, and move items between the two
- Profile and credential management

**Admins**
- Add, edit, and delete products
- View registered members
- Update admin account details

## Tech stack

Next.js · TypeScript · Tailwind CSS · Framer Motion · Zustand · Zod · React Hook Form

## Getting started

Requires Node.js [18+] and the [backend](https://github.com/eniszekiqi/[CARVEGOODS-BACKEND-REPO]) running locally.

```bash
git clone https://github.com/eniszekiqi/[CARVEGOODS-FRONTEND-REPO].git
cd [CARVEGOODS-FRONTEND-REPO]
npm install
cp .env.example .env.local
npm run dev
```

```env
NEXT_PUBLIC_API_URL=http://localhost:[BACKEND-PORT]
```

## What I learned

- Building a full flow from login to checkout-style cart behavior
- Keeping UI state in sync with URL query parameters
- Refreshing expired access tokens automatically on 401 responses

## Author

Enis Zekiqi · [Portfolio](https://eniszekiqidev.netlify.app/) · [GitHub](https://github.com/eniszekiqi) · enis_zekiqi@hotmail.com