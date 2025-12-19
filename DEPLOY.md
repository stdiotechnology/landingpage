# Deploying to Cloudflare Pages

This project is a React static site built with Vite. It is ready for deployment on Cloudflare Pages.

## Prerequisites
- A Cloudflare account.
- A GitHub/GitLab account (recommended for auto-deployments).

## Option 1: Git Integration (Recommended)
1.  **Push to Git**: Push this project to a new repository on GitHub/GitLab.
2.  **Dashboard**: Go to Cloudflare Dashboard > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3.  **Select Repo**: Choose your new repository.
4.  **Configure Build**:
    - **Framework Preset**: Select `Vite` (or `React`).
    - **Build command**: `npm run build`
    - **Build output directory**: `dist`
5.  **Environment Variables**:
    - Add a variable `NODE_VERSION` with value `20.19.0` (or higher) to match the project requirements.
6.  **Deploy**: Click **Save and Deploy**.

## Option 2: Direct Upload (Drag & Drop)
1.  Run `npm run build` locally.
2.  Go to Cloudflare Dashboard > **Workers & Pages** > **Create application** > **Pages** > **Direct Upload**.
3.  Upload the `dist` folder generated in your project directory.

## Option 3: Wrangler CLI (Manual Deployment)
If you prefer to deploy from your terminal without using the web dashboard:
1.  **Build the project**:
    ```bash
    npm run build
    ```
2.  **Deploy**:
    ```bash
    npx wrangler pages deploy dist --project-name=landingpage
    ```
    *You will be asked to log in to Cloudflare the first time.*

## Optimization Tips
- **Large Image**: The background image `src/assets/images/main.jpg` is very large (~6MB). Consider compressing it to <500KB for faster loading.
- **Node Version**: This project uses a newer version of Vite which requires Node.js 20.19+ or 22.12+.
