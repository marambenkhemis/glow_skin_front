# GlowSkin – Frontend

## Project Overview

GlowSkin is a beauty and skincare e-commerce web application developed using Angular.

The application provides an online shopping experience where customers can browse skincare products, view product details, manage their shopping cart and place orders.

It also includes dedicated interfaces for administrators, preparateurs and delivery personnel.

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- RxJS
- Bootstrap (if used in the project interface)

## Main Features

### Customer Interface
- User registration and login.
- Browse the product catalogue.
- View product details.
- Search for products.
- Filter products by category.
- Add products to the shopping cart.
- Manage shopping cart items.
- Place orders.

### Administrator Interface
- Manage products and categories.
- Manage users.
- Manage delivery personnel and preparateurs.
- Manage orders.

### Preparateur Interface
- View assigned orders.
- Manage order preparation.
- Update order preparation status.

### Delivery Personnel Interface
- View assigned orders.
- Manage delivery operations.
- Confirm or refuse deliveries.

## Project Structure

```text
src/
└── app/
    ├── components/
    │   ├── admin/
    │   ├── login/
    │   ├── navbar/
    │   ├── panier/
    │   ├── produits/
    │   │   ├── catalogue/
    │   │   └── produit-detail/
    │   └── register/
    │
    ├── dashboards/
    │   ├── livreur-dashboard/
    │   └── preparateur-dashboard/
    │
    ├── environments/
    ├── Gaurds/
    ├── models/
    ├── services/
    ├── app.config.ts
    └── app.routes.ts
```

## Installation and Execution

### Prerequisites
- Node.js
- npm
- Angular CLI

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd GlowSkin-Frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

### 5. Open the application

Navigate to:

http://localhost:4200

## Backend Connection

The frontend communicates with the Spring Boot backend through REST APIs.

Default API URL:

http://localhost:8081/api

Make sure the backend and PostgreSQL database are running before using the application.

## Project

GlowSkin – E-commerce Web Application
