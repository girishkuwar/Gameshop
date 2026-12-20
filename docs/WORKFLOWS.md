# Routes and Workflows

## Customer Registration

1. The user opens `/signup`.
2. Supabase Auth creates the authentication account.
3. A matching record is added to `users`.
4. A cart record is created in `cart`.
5. The user is directed to `/login`.

## Customer Login

1. The user submits credentials on `/login`.
2. Supabase Auth validates the credentials.
3. The application looks up the matching `users` record and cart.
4. The user's name, ID and cart ID are stored in `localStorage`.

## Browsing and Cart

- `/productlist` displays games.
- `/category` lists category-based results.
- `/productpage/:id` loads game details and Supabase screenshots.
- The cart is maintained in React context and browser `localStorage`.
- A customer may add products on the product page and remove them on `/cart`.

## Checkout

`/payment` currently provides a demo card form.

1. The cart total and item count are calculated.
2. Card fields are checked for basic format only.
3. A record is inserted into `payment`.
4. An order is inserted into `orders` for every cart item.
5. The cart is cleared.
6. The customer is redirected to `/invoice/:id`.

This checkout does not perform a real payment transaction.

## Adding a Game

1. Administrator opens `/admin/addgame`.
2. Game details are inserted into `games`.
3. The administrator is redirected to `/admin/addgame/uploader/:id`.
4. A cover image is uploaded to `gamespics/public/<game-id>/cover.jpg`.
5. Optional screenshots are uploaded to the same game folder.
6. The game record is updated with the cover URL.

## Editing a Game

1. Administrator opens `/admin/gamelist`.
2. An edit action opens `/admin/gamelist/updategame/:id`.
3. The game record is loaded and displayed in a form.
4. An optional new cover image is uploaded.
5. Game fields are updated in Supabase.

## Order Management

1. `/admin/orders` loads records from `orders`.
2. Each row keeps an independent status selection.
3. Saving updates that order's `status` field.

Supported status values used by the interface:

- `Pending`
- `Download`
- `Canceled`

## Admin Access

After `/admin` credentials are verified against the `admin` table, the username is stored as `Admin` in `localStorage`. The admin layout remains authenticated until the user logs out or the stored value is removed.
