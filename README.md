# eanjj.com

Ean Johnson's personal site: a landing page and a blog, in a lacquered-wood Frutiger Aero style over
his own photographs. Static HTML and CSS, built with [Eleventy](https://www.11ty.dev/).

## Run it

    pnpm install
    pnpm dev        # http://localhost:8090, drafts included
    pnpm build      # writes _site/, drafts left out

## Write a post

Add a Markdown file to `src/blog/posts/`. The file name becomes the address (`my-post.md` is
`/blog/my-post/`).

    ---
    title: The title
    date: 2026-11-12
    summary: One line for the blog list. Optional.
    draft: true
    ---
    The post, in Markdown.

Delete the `draft` line to publish it.

## Add a belief

`/beliefs/` lists what you believe, one Markdown file per claim in `src/beliefs/`. The intro above
the list is the body of `src/beliefs.md`. The page, its intro and its menu button only appear on the
real site once at least one belief isn't a draft.

    ---
    title: The claim, as one sentence.
    order: 10              # lower comes first
    restsOn: other-belief  # optional: the file name (no .md) of the belief this follows from
    status: settled        # optional badge: settled | working | changed
    since: 2026-11-28      # optional
    essay: /blog/my-post/  # optional: where you argue for it
    essayTitle: My post
    draft: true
    ---
    Why you believe it. Optional.

When you change your mind, don't delete the old wording. Rewrite `title`, set `status: changed`,
and add the old one:

    changed:
      - was: The old wording.
        date: 2026-12-01
        why: What changed your mind.

## Where things are

| What | Where |
|---|---|
| The biography | `src/index.md` |
| Beliefs, one file each | `src/beliefs/` |
| Project tiles on the landing page | `src/_data/projects.json` |
| Title, taglines, menu, background list, music tracks | `src/_data/site.json` |
| Colours, the wood, type | `src/assets/css/site.css` (tokens at the top) |
| Default wood and typeface | `data-wood` / `data-font` on `<html>` in `src/_includes/base.njk` |
| Every UI piece, and the wood/typeface choices | `/styleguide/` (not in the nav) |

## Backgrounds

`pnpm backgrounds` exports the photos listed in `scripts/make-backgrounds.sh` from the camera
backup folder into `src/assets/bg/`, resized to 2560 and 1280 wide as AVIF and JPEG, with all
metadata stripped. To add one, add a line there and its name to `backgrounds` in `site.json`.

## Credits

- Photographs: Ean Johnson.
- Typefaces: Hind and Source Sans 3, SIL Open Font License.
