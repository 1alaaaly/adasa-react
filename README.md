# عدسة (Adasa) — Photography Blog

Arabic (RTL) photography blog built with **Vite + React 18 + react-router-dom 6**.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  data.js            articles, authors, categories (edit content here)
  App.jsx            routes
  styles.css         dark theme / orange accents / RTL
  components/        Header, Footer, ArticleCard, Newsletter, Icons, Logo, Avatar
  pages/             Home, Blog (search, filters, grid/list, pagination), Article, About
```

Routes: `/` · `/blog` (`?cat=lighting|portrait|landscape|technique|gear`) · `/blog/:id` · `/about`

Cover images load from picsum.photos (seeded). Replace `image` fields in `src/data.js` with your own photos.
