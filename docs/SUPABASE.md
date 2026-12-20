# Supabase Database and Storage

GameShop uses one Supabase client configured in `src/config/supabaseclient.js`. It requires:

```env
REACT_APP_SUPABASE_URL=...
REACT_APP_ANON_KEY=...
```

## Tables

| Table | Used for |
|---|---|
| `admin` | Admin login records |
| `users` | Customer profile records |
| `cart` | Customer cart reference |
| `category` | Game categories |
| `games` | Game name, description, price, category and cover URL |
| `payment` | Demo payment totals and customer references |
| `orders` | Purchased game orders and status |
| `contactus` | Contact form submissions |

## Expected Relationships

- `games.cat_id` points to `category.id`.
- `users.id` points to `cart.user_id`.
- `payment.customer_id` references a customer ID.
- `orders.userid` is used as the customer ID.
- `orders.payment_id` relates an order to a payment record.
- `orders.gameid` relates an order to a game record.

Exact constraints and relationships should be verified in the Supabase Table Editor.

## Storage Bucket

Create a public or appropriately policy-protected bucket named:

```text
gamespics
```

Recommended file layout:

```text
gamespics/
└── public/
    └── <game-id>/
        ├── cover.jpg
        ├── shot-1-<timestamp>.jpg
        └── shot-2-<timestamp>.png
```

The cover uploader overwrites `public/<game-id>/cover.jpg`.

## Screenshot Discovery

The product page lists files under `public/<game-id>/` and creates public URLs through the Supabase storage API. Supported filenames should end in:

- `.jpg`
- `.jpeg`
- `.png`
- `.webp`
- `.gif`

`cover.jpg` is excluded from the screenshot list.

## Authentication

Customer sign-up and sign-in use Supabase Auth and also create/read application records in `users`.

The admin panel currently uses direct queries against the `admin` table and stores the username in `localStorage`. This is suitable only for development. Production should use Supabase Auth, an admin role or claims, and restrictive Row Level Security policies.

## Recommended Production Policies

- Enable Row Level Security for every table.
- Do not allow public inserts or updates to `admin`.
- Allow customers to read only their own orders and cart.
- Allow only approved admin roles to create, update or delete games and payment records.
- Keep the `gamespics` bucket readable where public game media is required.
- Restrict storage uploads and deletions to authenticated administrators.
- Never store real card numbers or CVV values in database tables.
