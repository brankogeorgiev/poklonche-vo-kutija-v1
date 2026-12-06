<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- Default copy lives in src/lib/i18n.tsx (mk/en); admins override any key via the site_texts table, merged in LangProvider — keeps code defaults while letting the owner edit text.
- Gift boxes, builder steps and builder options live in DB tables (gift_boxes, builder_steps, builder_options) read through src/lib/catalog.ts queries; admin-only writes via has_role — the owner manages the catalog without code changes.
- Box photos upload to the private box-images bucket and are stored as long-lived signed URLs, because public buckets are blocked in this workspace.

- Pickup settings use a singleton public shop_settings row with admin-only updates; checkout and admin share its query so changes reach both order flows.
- Shared OrderForm handles predefined and custom orders; orderFieldsSchema and database validation enforce pickup/delivery requirements.
- Customer history is scoped by orders.user_id with own-order RLS; all discount totals are calculated by src/lib/discounts.ts so checkout, stored orders and tests use the same rules.
