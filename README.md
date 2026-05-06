# Japanese E-Commerce Product Listing

This project is a React-based product listing interface built with Vite and Tailwind CSS v4. It fetches product data from the [FreeAPI Random Products](https://api.freeapi.app/api/v1/public/randomproducts) endpoint and presents it in a densely packed, high-contrast, "tacky yet polished" aesthetic inspired by popular Japanese e-commerce websites like Rakuten and ZOZOTOWN.

## Features

- **Authentic Japanese UI/UX**: Dense grids, high-contrast colors (red, black, white), bilingual text (Japanese/English), and promotional banners mimicking the energetic feel of Japanese online shopping.
- **Dynamic API Data Integration**: Fetches real-time product data dynamically and elegantly maps it into responsive product cards displaying title, brand, discounted prices, ratings, and stock.
- **Custom Generated Assets**: Includes custom, kawaii-style category icons and high-quality fallback product images that seamlessly replace broken API thumbnails using CSS `mix-blend-mode`.
- **Responsive Layout**: A mobile-first design that scales gracefully to desktop sizes using Tailwind's utility classes.

## Technologies Used

- **React 18**
- **Vite**
- **Tailwind CSS v4**

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Clone or download the repository.
2. Open a terminal in the project directory.
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the Vite development server:
```bash
npm run dev
```
Then, open the provided localhost URL (usually `http://localhost:5173`) in your browser to view the application.

## Troubleshooting

- **Broken API Images**: The FreeAPI relies on dummyjson.com, which recently changed their asset routing resulting in broken `thumbnail` URLs. This project features dynamic fallback image replacements inside `App.jsx` to ensure a consistent, beautiful UI regardless of the upstream API image availability.
