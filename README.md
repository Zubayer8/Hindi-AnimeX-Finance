# Hindi AnimeX

**Your friendly guide to finance, with an anime twist!**

Welcome to Hindi AnimeX, a production-quality, multilingual financial content website powered by AI. This repository contains the full source code for the React frontend and Vercel Serverless Functions backend.

The site is designed to be "deploy once, maintain rarely," with dynamic content fetched from public APIs and generated on-demand by an AI.

## ✨ Features

- **Multilingual Support:** Full i18n for English, Hindi, Bengali, Japanese, Chinese, and Korean.
- **Dynamic Content:** Market data from CoinGecko, ExchangeRate.host, and Alpha Vantage.
- **AI-Powered Explanations:** Get complex financial topics explained in a simple, anime-style story.
- **Financial Calculators:** Tools for Compound Interest, SIP, Loan EMI, and Crypto P/L.
- **AdSense Ready:** Built with SEO and AdSense best practices in mind. Includes all necessary pages (Privacy, Terms, etc.) and a cookie consent modal.
- **Secure:** All API keys and secrets are handled server-side in Vercel Functions.
- **Modern Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Vercel.
- **Automated Deployments:** Deploys automatically from the `main` branch when connected to Vercel.

## 🚀 Getting Started & Local Development

### 1. Prerequisites

- Node.js (v18 or later)
- `npm` (v8 or later)
- Vercel CLI (optional, for local testing: `npm install -g vercel`)

### 2. Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/hindi-animex.git
    cd hindi-animex
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### 3. Running Locally

The best way to run this project locally is with the Vercel CLI, as it accurately simulates the serverless function environment.

1.  **Create a local environment file:**
    *   Copy the `.env.example` file to a new file named `.env.local`.
    *   Open `.env.local` and add your secret API keys:
        ```
        OPENAI_API_KEY=your_openai_key
        ALPHA_VANTAGE_KEY=your_alpha_vantage_key
        ADMIN_HEALTH_TOKEN=your_secret_admin_token
        ```

2.  **Start the development server:**
    ```bash
    vercel dev
    ```
    This command will start the Vite server for the frontend and the serverless functions backend simultaneously. The application will be available at `http://localhost:3000`.

## 🚀 Deployment to Vercel

Deployment is designed to be as simple as possible.

1.  **Connect your GitHub repo to a new Vercel project.**
2.  **Add your secrets** (API keys) as Environment Variables in the Vercel project settings.
3.  **Push to the `main` branch.** Vercel will handle the rest.

For a detailed, step-by-step guide, please see **`DEPLOY_STEPS.txt`**.

## 📚 Important Documentation

- **`DEPLOY_STEPS.txt`**: Your primary guide for the initial production deployment and secret setup on Vercel.
- **`README/ADSENSE_CHECKLIST.md`**: A checklist to follow to maximize your chances of getting AdSense approval.
- **`/api` directory**: Contains the source code for the Vercel Serverless Functions.
