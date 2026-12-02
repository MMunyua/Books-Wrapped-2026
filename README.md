# Books Wrapped 2026

Hello there.
Here's a responsive React + Vite prototype for a personal bookshelf retrospective. It starts with sample data and can be switched to your existing Supabase database see step 3.

## 1. Requirements

- Node.js 20 or newer
- npm
- A Supabase project (only needed when you switch off sample mode)

## 2. Run locally

```bash
npm install
npm run dev
```

The project starts in **sample-data mode**, so it works before you connect Supabase.

## 3. Connect your Supabase project

Create an `.env` file and fill in:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
VITE_USE_SUPABASE=true
```

The app does not write to Supabase. It only performs a SELECT request.

### Important security note

The Supabase publishable key (or legacy anon key) is intended to be used in a browser, but ensure your Row Level Security policies must explicitly permit the intended anonymous SELECT access and must not expose unrelated private data. Never put a secret/service-role key in an environment variable.

## 4. How the app calculates the insights

- Total books: number of rows returned from my table `book`
- Read / reading / unread: count each `book_status` value separately
- Reading completion: read / total × 100
- Top five authors: group books by `author_id`, sort by total book count, then break ties by read count (descending), reading count (descending), and unread count (descending); author name is the final deterministic tie-breaker
- Author country: `author.country`
- Country collection: distinct author-country values, with book counts
- Category highlights: group books by `category`

Country labels are normalised for the map in `src/utils/countryNames.ts`. Add aliases there if your data contains additional spellings.

## 5. Customise

- Adjust colours and typography in `src/styles.css` (CSS variables are at the top).
- Change the sample records in `src/data/sampleBooks.ts`.
- Change slide order/content in `src/App.tsx`.
- The final slide uses browser print as a simple save/share fallback. You can later replace this with a dedicated image-export library if you want a one-click PNG card.

## Notes

- The world map uses Natural Earth country boundaries from the `world-atlas` package.
- Country names in the author table are used as author-origin countries.
- There is no authentication flow and no database update.
