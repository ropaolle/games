# Games

Game covers and overviews.

## Publishing

The site is deployed to [GitHub Pages](https://ropaolle.github.io/games/) by the
GitHub Actions workflow whenever changes are pushed to `main`. To enable
deployment, set **Settings → Pages → Build and deployment → Source** to
**GitHub Actions**. You can also start a deployment manually from the Actions tab.

## Links

- [Tailwind Examples](https://estevanmaito.github.io/tailwind-starter-kit/docs/alerts)
- [SVG Icons](https://www.svgrepo.com/vectors/game/multicolor/3)

## Optimize images

To use high resolution images we need to optimize each image with getImage() at build time. Right now all images are pre-optimized.

```ts
import { getImage } from "astro:assets";

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/gallery/**/*.{jpeg,jpg,png,gif,webp,JPEG,JPG,PNG,WEBP}",
  { eager: true },
);

// Optimize each image with getImage() at build time
const images = await Promise.all(
  Object.entries(imageModules).map(async ([path, mod]) => {
    const optimized = await getImage({ src: mod.default, width: 600, height: 600, format: "webp" });
    const filename = path.split("/").pop() ?? "";
    const id = filename.slice(0, -4);

    return { src: optimized.src, filename, id };
  }),
);
```

## Download PS4 covers

Python script som laddar ner omslagsbilder till PS4 spel från PSN. Jag kan använda mina egna behörighetskoder. Scriptet ska hämta alla omslag baserat på en list med TITLE-ID av typen CUSA24767, CUSA16596, CUSA15717, CUSA00419.

- [Covers](https://cdn.mobygames.com/covers/3778724-littlebigplanet-3-playstation-3-front-cover.jpg)

- Gå till `https://www.playstation.com/` och logga in.
- Gå till `https://ca.account.sony.com/api/v1/ssocookie`, kopiera `npsso` och lägg in den i scriptet.

```sh
cd .cover-download
python3 -m venv venv
source venv/bin/activate
# pip install psnawp requests
python dlps4.py
```
