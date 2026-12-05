# Momomia — independent concept demo

A responsive React + Vite concept site with original food imagery, a reduced-motion-aware infinite showcase, filterable concept catalog, and optional public-read Supabase catalog.

The site is an independent concept design and is not commissioned by or affiliated with Momomia. The local catalog entries are visual placeholders, not verified dishes, prices, ingredients, offers, address, hours, or contact details. The demo does not take orders, bookings, or enquiries.

## Run locally

Install dependencies with npm install, then start with npm run dev.

Create .env.local from .env.example to connect the catalog:

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...

Only a publishable key belongs in this browser app. Never use a Supabase secret or service-role key in Vite variables.

## Supabase catalog

supabase/schema.sql creates a separate, read-only public catalog table and clearly labeled sample records. Review it against the existing project before applying. The browser only selects rows that are published and either marked as demo content or verified. Row Level Security is enabled; public users cannot write catalog rows. The application falls back to local concept data if the project is not configured or the table has no visible rows.

For real menu content, replace concept rows only with details verified by the restaurant. Keep is_demo = false and set is_verified = true only after verification.

## Netlify

netlify.toml sets npm run build and dist. Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in the Netlify site's environment settings before deployment if the hosted catalog is connected.

## Generated art

The hero and menu photographs are original AI-generated concept images, not photographs of Momomia's actual dishes.
