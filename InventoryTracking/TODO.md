# TODO - Convert Inertia+React to Blade+Tailwind

## Step 1 - Baseline
- [x] Inspect current stack (Laravel + Inertia + React + Tailwind)
- [x] Identify Inertia entrypoints (`resources/views/app.blade.php`, controllers returning `Inertia::render`)

## Step 2 - Routing & Controllers
- [ ] Replace `Route::inertia(...)` with Blade routes/views
- [ ] Replace all `Inertia::render(...)` usage in controllers with `return view(...)`
- [ ] Replace `Inertia::flash(...)` usages with Laravel flash/session messages

## Step 3 - Blade UI scaffolding
- [ ] Create base layouts:
  - [ ] `resources/views/layouts/app.blade.php`
  - [ ] `resources/views/layouts/auth.blade.php`
- [ ] Replace Inertia root in `resources/views/app.blade.php` with Blade layout

## Step 4 - Screens (Blade conversion)
- [ ] Implement Blade views matching current TSX pages:
  - [ ] dashboard
  - [ ] inventory
  - [ ] reports
  - [ ] stock-transactions
  - [ ] transfers
  - [ ] warehouse-locations
  - [ ] settings/profile
  - [ ] settings/security
  - [ ] settings/appearance
  - [ ] teams/index + teams/edit
  - [ ] auth pages

## Step 5 - Tailwind
- [ ] Ensure `resources/css/app.css` compiles with Tailwind (keep existing)

## Step 6 - Remove React/Inertia runtime
- [ ] Update `vite.config.ts` to remove React/Inertia plugins and entries
- [ ] Remove `<x-inertia::app />` and `@viteReactRefresh` from Blade
- [ ] Remove/stop generating `resources/js/app.tsx` entry

## Step 7 - Cleanup & Verification
- [ ] Run `npm run build`
- [ ] Run `php artisan test`
- [ ] Smoke test key URLs

