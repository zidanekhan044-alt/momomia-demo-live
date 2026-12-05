-- Public read-only concept catalog. This table stores no visitor information.
create table if not exists public.momomia_menu_items (
  id text primary key,
  name text not null,
  category text not null,
  description text not null default '',
  image_url text,
  is_published boolean not null default false,
  is_demo boolean not null default true,
  is_verified boolean not null default false,
  sort_order integer not null default 0
);

alter table public.momomia_menu_items enable row level security;

revoke all on table public.momomia_menu_items from anon, authenticated;
grant select on table public.momomia_menu_items to anon, authenticated;

drop policy if exists "Public can read published concept or verified menu items"
  on public.momomia_menu_items;

create policy "Public can read published concept or verified menu items"
  on public.momomia_menu_items
  for select
  to anon, authenticated
  using (is_published = true and (is_demo = true or is_verified = true));

insert into public.momomia_menu_items
  (id, name, category, description, image_url, is_published, is_demo, is_verified, sort_order)
values
  ('concept-steamed', 'The soft fold', 'Steamed',
   'A visual study in delicate pleats, warm ceramic and a little heat.',
   '/momo-steamed.jpg', true, true, false, 1),
  ('concept-seared', 'The golden edge', 'Seared',
   'A visual study in contrast: tender folds against a crisp, golden base.',
   '/momo-seared.jpg', true, true, false, 2),
  ('concept-chilli', 'The chilli finish', 'Chilli',
   'A visual study in deep reds, roasted warmth and handmade texture.',
   '/momo-hero.jpg', true, true, false, 3)
on conflict (id) do nothing;
