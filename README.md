# Landing Page & Blog

BYOA Project 2: A landing page and Blog

A clean, simple, fast, and capable landing page with blog built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ⚡ **Fast**: Built with Next.js 14 and static site generation
- 🎨 **Clean Design**: Minimal, modern interface with Tailwind CSS
- 📱 **Responsive**: Looks great on all devices
- 🌙 **Dark Mode**: Automatic dark mode support based on system preferences
- 📝 **Blog**: Markdown-based blog system with automatic parsing
- 🔍 **SEO Optimized**: Built-in metadata and optimization
- 🚀 **Production Ready**: Optimized for deployment on Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── blog/
│   │   ├── [slug]/
│   │   │   └── page.tsx      # Dynamic blog post pages
│   │   └── page.tsx          # Blog listing page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── Header.tsx            # Navigation header
│   └── Footer.tsx            # Footer component
├── content/
│   └── blog/                 # Markdown blog posts
├── lib/
│   └── posts.ts              # Blog post utilities
└── public/                   # Static assets
```

## Adding Blog Posts

1. Create a new `.md` file in the `content/blog/` directory
2. Add front matter at the top:

```markdown
---
title: "Your Post Title"
date: "2024-01-15"
excerpt: "Optional short description"
---

Your content here in Markdown...
```

3. Save the file and your post will automatically appear on the blog!

## Customization

### Update Site Metadata

Edit `app/layout.tsx` to change the site title and description:

```typescript
export const metadata: Metadata = {
  title: "Your Site Name",
  description: "Your site description",
};
```

### Customize Styling

- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Use Tailwind classes in component files

### Update Branding

- Edit the brand name in `components/Header.tsx`
- Update footer in `components/Footer.tsx`
- Modify the landing page content in `app/page.tsx`

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

This project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Built With

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [gray-matter](https://github.com/jonschlinkert/gray-matter) - Front matter parsing
- [remark](https://remark.js.org/) - Markdown processing

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
