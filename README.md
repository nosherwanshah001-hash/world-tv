# World TV

A simple web page for browsing and watching free, publicly available TV channels from around the world. Search by name, filter by country or category, and save favourites.

## How it works

- `index.html` is the whole app. It plays streams in the browser using [hls.js](https://github.com/video-dev/hls.js).
- `data/channels.json` is the channel list, built from the public [iptv-org](https://github.com/iptv-org/iptv) index.
- `scripts/build.mjs` rebuilds that list. A GitHub Action runs it once a day, so dead links drop out and new channels appear without any work from you.

## Put it online

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

GitHub Pages on a free account needs the repository to be public.

## Password

The site asks for a password before showing anything. The default is `0000`. This is a light lock on the page, not real security: the repository is public, so the code and channel list can still be read on GitHub.

## Adding your own channels

Open **My channels** on the site. Nothing there needs a code change.

- **Add channel**: a name, a category you choose, an access label (Free, Subscription, Login required, Unavailable), and either a stream link, a provider page, or neither.
  - With a stream link it plays on the site.
  - With only a provider page it shows an "Open provider site" button, for services you watch on their own site with your account.
  - With neither it is listed only, so you can keep a catalogue and fill in sources later.
- **Import**: give the link or pasted contents of an M3U playlist from a provider you subscribe to, or of a channel directory in JSON form. The format is detected automatically.
  - Directory fields understood: `name`, `url` or `stream`, `website` or `site`, `country`, `category` or `categories`, `logo`, `access`, `is_nsfw`.
  - You can limit an import to one country or category. One source can add up to 3,000 channels.
  - Entries the source marks as adult are skipped unless you tick the box to include them, and then they go only to the locked 18+ tab.
- **Check streams**: tests every stream link you added and labels it Working, Dead link, Access refused, Not reachable from a website, or Blocked http link. **Manage → Remove dead links** clears the dead ones.
- **Manage**: remove a whole playlist, save a backup file, restore it on another device, change the 18+ PIN.
- The pencil on a channel edits or deletes it.

These channels are saved only in the browser you add them in. They are never uploaded to this repository, which matters because provider links usually contain your login.

For free public channels you want on every device, list them in `data/my-channels.json`:

```json
[
  { "name": "Example News", "url": "https://example.com/live.m3u8", "category": "News", "access": "free" },
  { "name": "Example Premium", "site": "https://example.com/watch", "category": "Movies", "access": "subscription" }
]
```

This file is public. Never put a provider link with a login in it.

## 18+ tab

Channels you mark as 18+ (or that an imported source marks as adult, if you chose to include them) appear only in the **18+** tab. It asks you to confirm you are an adult and enter a PIN (default `0000`, change it under Manage). They never show in All, Favourites, My channels or search. The lock closes again when the page is reloaded.

The built-in list still leaves adult channels out. The 18+ tab holds only what you add yourself.

## When a channel will not play

The player says why and what to do. The reasons it can tell apart:

- **http:// link**: browsers block these on an https:// site.
- **DRM-protected**: encrypted streams only play in the provider's own app.
- **HTTP 401/403**: region lock, or the link needs a login or has expired.
- **HTTP 404/410**: the link is gone.
- **Could not reach the stream**: offline, or the server does not allow playback inside other websites.
- **Not a valid playlist**, **unsupported format**, **timeout**.

Services that use their own apps and DRM cannot be added here; use their apps with your account.

## Good to know

- This site hosts no video. It only links to streams that broadcasters and others have made publicly available.
- Paid channels (premium sports, movie networks and so on) are not included.
- Some channels are offline, only work in their home country, or block playback inside other websites. If one fails, the player tries the channel's other sources automatically.
- Adult channels are left out.

## Update the list by hand

```
node scripts/build.mjs
```

Needs Node 18 or newer.
