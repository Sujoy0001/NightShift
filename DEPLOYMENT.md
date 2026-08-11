# Vercel Deployment Guide - unreading code

Your Next.js project is **100% production-ready** for Vercel deployment!

## Option 1: GitHub + Vercel (Recommended)

1. **Initialize Git & Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial release of unreading code app"
   ```
2. **Create a Repository on GitHub**:
   - Create a new repository on GitHub (e.g. `unreading-code`).
   - Push your code:
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/unreading-code.git
     git branch -M main
     git push -u origin main
     ```

3. **Deploy on Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and log in.
   - Click **Import** next to your `unreading-code` repository.
   - Click **Deploy**. Vercel will automatically build and publish your app to a live `.vercel.app` domain!

---

## Option 2: Deploy directly via Vercel CLI

1. Open terminal in the project directory (`E:\CodingWalla`).
2. Run:
   ```bash
   npx vercel
   ```
3. Follow the interactive prompts to log in and deploy.
