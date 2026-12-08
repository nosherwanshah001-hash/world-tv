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
