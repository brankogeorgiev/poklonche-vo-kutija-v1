# Poklonche gift box ordering website

## What you'll get
- **Home page**: Poklonche logo, blush-pink and burgundy look, a welcome section featuring your gift box photos, and a call to order.
- **Gift boxes page**: all 6 of your boxes (box1–box6) as cards with a name, short description and price. These are placeholders you can change later.
- **Order page**: a form with the chosen box, name, phone, email, delivery address, delivery date, gift message and notes. Every order is saved.
- **Admin orders list**: a sign-in protected page where you see all orders, newest first, and mark them as new, in progress or delivered.
- **Language switch**: Macedonian (the default) and English, set from the top menu and remembered for each visitor.
- **Contact / About**: a short story and a link to your Instagram.

## Technical details
- Lovable Cloud stores orders in an `orders` table. Visitors can only add orders. Only an admin can read or update them, checked with a user_roles table.
- Orders are checked in a server function with zod before they are saved.
- The uploaded photos and logo are stored as hosted files. Routes: /, /boxes, /order, /about, /admin.
- Translations live in a small dictionary with a React context for the switch.
