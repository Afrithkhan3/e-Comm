# e-Comm — Software Requirements Specification

**Version:** 1.0  
**Status:** Initial requirements baseline

## 1. Project Overview

e-Comm is a full-stack, single-vendor, multi-category e-commerce platform targeting the United Arab Emirates market. The platform provides a modern online shopping experience and an administrative interface for managing commercial operations.

## 2. Business Requirements

- Store type: General e-commerce
- Target market: United Arab Emirates
- Default currency: AED
- Business model: Single vendor
- Payment methods: Cash on delivery and online payments
- Design: Modern premium e-commerce
- Production hosting: cPanel

## 3. Technology Stack

- Frontend: React.js, TypeScript, Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- Routing: React Router
- API communication: Axios
- Backend: Node.js, Express.js, TypeScript
- Database: MySQL
- Database driver: mysql2
- Authentication: JWT, secure HTTP-only cookies and password hashing
- Version control: Git and GitHub
- Hosting: cPanel

## 4. User Roles

### Guest

Browse products, search, filter, view product details, add products to a temporary cart and register an account.

### Customer

Manage a profile, shipping addresses, shopping cart, wishlist, checkout, payments, order history and product reviews.

### Administrator

Manage products, categories, inventory, customers, orders, discounts, reviews, sales reports and store settings.

## 5. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | Customer registration and secure authentication |
| FR-02 | Role-based access control |
| FR-03 | Product catalogue and category management |
| FR-04 | Product search, filtering and sorting |
| FR-05 | Product details and variants |
| FR-06 | Shopping cart management |
| FR-07 | Wishlist management |
| FR-08 | Shipping address management |
| FR-09 | Checkout and server-side price validation |
| FR-10 | Cash on delivery |
| FR-11 | Online payment integration |
| FR-12 | Order creation and tracking |
| FR-13 | Inventory management |
| FR-14 | Administrative dashboard |
| FR-15 | Product reviews and ratings |
| FR-16 | Discounts and coupon management |
| FR-17 | Sales reports and analytics |
| FR-18 | Email notifications |
| FR-19 | Password recovery and email verification |
| FR-20 | Invoice generation |

## 6. Non-Functional Requirements

- Security: HTTPS, password hashing, secure sessions, input validation, parameterized SQL queries and authorization.
- Performance: Pagination, database indexing, optimized assets and lazy loading.
- Responsiveness: Support desktop, tablet and mobile devices.
- Maintainability: Modular architecture, reusable components and technical documentation.
- Reliability: Database transactions, error handling and backup procedures.
- Accessibility: Semantic HTML, keyboard navigation and accessible controls.
- Data integrity: Relational constraints, validated data and consistent inventory operations.
- Testability: Unit, integration and end-to-end testing.
- Deployment: Compatibility with cPanel Node.js and MySQL hosting.

## 7. System Architecture

The application follows a three-tier architecture:

1. Presentation layer: React and TypeScript.
2. Application layer: Node.js and Express REST APIs.
3. Data layer: MySQL relational database.

The frontend communicates with the backend through HTTPS APIs. The backend validates requests, enforces authorization, executes business logic and accesses the database through parameterized SQL queries.

## 8. Development Releases

### Release 1 — MVP

Customer storefront, authentication, product catalogue, shopping cart, cash-on-delivery checkout, order management, administrative product management and database integration.

### Release 2 — Commercial Features

Online payments, product variants, advanced inventory, wishlist, reviews, coupons, notifications, invoices and sales analytics.

### Release 3 — Production Readiness

Automated testing, security hardening, performance optimization, CI/CD, backups, cPanel deployment and documentation.

## 9. Pending Business Decisions

- Online payment provider.
- Merchant registration and payment eligibility.
- VAT registration and applicable tax treatment.
- Shipping fees and delivery policies.
- Returns and refund policies.
- Production hosting resource limits.
- Supported production Node.js and MySQL versions.

## 10. Project Objective

Deliver a secure, maintainable and deployment-ready e-commerce application demonstrating professional full-stack development, relational database design, REST API development, authentication, version control and production deployment practices.