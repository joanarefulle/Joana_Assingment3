This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab 1 Answers

1. **Why do we `await params` in Next.js 16?**  
   Route parameters are provided as a promise in Next.js 16, so `await params` is needed to read the actual slug value.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**  
   `loading.tsx` shows while the route is loading or streaming, while `error.tsx` shows if the route throws a runtime error.

3. **Why must `error.tsx` start with `"use client"`?**  
   An error screen is a React Error Boundary and needs client-side behavior, including the interactive `retry` button.

## Favorite Button Activity

1. **Which file has `"use client"`, and why does it need it?**  
   `app/projects/[slug]/favorite-button.tsx` has `"use client"` because it uses `useState` and handles button clicks in the browser.

2. **Why does your project page not have `"use client"`?**  
   The project page is a Server Component that fetches or finds project data and awaits route parameters, so it does not need browser state.

3. **What did the error say when you removed `"use client"`?**  
   It said that `useState` is only available in Client Components and asked me to mark the file or its parent with `"use client"`.

4. **If you refresh the page, does the button go back to "Add to favorites"? Why?**  
   Yes. A refresh remounts the component and recreates its state from `useState(false)`, and the favorite is not stored permanently.

## Server and Client Components Activity

1. **Which of your files are Client Components, and why?**  
   `app/projects/project-search.tsx` and `app/projects/[slug]/favorite-button.tsx` are Client Components because they use `useState` and respond to typing or button clicks. `app/projects/error.tsx` is also a Client Component because it provides an interactive error boundary with `retry`.

2. **Why is your `/projects` page not a Client Component?**  
   `/projects` only reads project data and renders the page structure, so it does not need browser interactivity. It stays on the server and sends the data to the small search component.

3. **How does the list get from the server page to the search box?**  
   `app/projects/page.tsx` imports the project array and passes it as the `projects` prop to `ProjectSearch`, which is a Client Component.
