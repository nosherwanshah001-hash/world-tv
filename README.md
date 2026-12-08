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

- **Add channel**: a name, a stream link, a category you choose, and an optional logo.
- **Import playlist**: paste the M3U link or text from a TV provider you subscribe to. Every channel in it is added under that playlist's name.
- **Manage**: remove a whole playlist, save a backup file, restore it on another device, change the 18+ PIN.
- The pencil on a channel edits or deletes it.

These channels are saved only in the browser you add them in. They are never uploaded to this repository, which matters because provider links usually contain your login.

For free public channels you want on every device, list them in `data/my-channels.json`:

```json
[
  { "name": "Example News", "url": "https://example.com/live.m3u8", "category": "News", "logo": "" }
]
```

This file is public. Never put a provider link with a login in it.

## 18+ tab

Channels you mark as 18+ (or that arrive in a playlist group named Adult, XXX or 18+) appear only in the **18+** tab. It asks you to confirm you are an adult and enter a PIN (default `0000`, change it under Manage). They never show in All, Favourites, My channels or search. The lock closes again when the page is reloaded.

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
