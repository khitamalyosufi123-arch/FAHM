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

## Project rules

- Section list lives in `src/data/sections.ts`; header nav, home cards and footer all read from it so links never drift from the route files.
- Content sections (basics, olympiad topics) render the shared `SectionPage`; lab, tests, progress and library have their own page components in `src/components/sections/` because they are not lesson lists.
- Library categories and resources live in `src/data/library.ts`; each category has its own page at `/library/$categoryId` (route file `library_.$categoryId.tsx`). Resources stay empty until real approved references exist (never sample entries), and the access link appears only when a resource has a URL.
- Lessons use one `LessonTemplate` at `/lessons/$lessonId` so all lessons share one layout.
- The whole UI is RTL (`dir="rtl"` on `<html>`); use logical utilities (`ms/me`, `ps/pe`, `start/end`) instead of left/right.
- Styling goes through tokens and `@utility` classes in `src/styles.css`, plus button variants in `button.tsx`, never raw colors in components.
- The lab's 3D viewer (`src/components/lab/EtheneViewer.tsx`) is loaded with `React.lazy` behind `<ClientOnly>` in `LabPage` so three.js never runs during SSR; molecule geometry lives in `src/data/ethene.ts` (tested), not in the scene. Avoid drei `<Html>` there: it logs React 19 unmount warnings on navigation.
