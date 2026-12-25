# SNIPPETS

## Code

```tsx
// Blue border if the game is selected
const selected = false;
<div
  class={`overflow-hidden rounded-lg border transition group/card ${
    selected
      ? "border-blue-600 bg-blue-50 shadow-xl ring-4 ring-blue-400"
      : "border-gray-200 bg-white shadow-sm hover:shadow-md"
  }`}
>
...
</div>

// Green selected lable
<span class="pointer-events-none rounded-full bg-green-700 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
  ✓ SELECTED
</span>

// GamesByType
const gamesByType = {
  gamecube: { title: "GameCube", aspectRatio: "7/10", games: [] as GameType[], size: 0 },
  wii: { title: "Wii", aspectRatio: "50/71", games: [] as GameType[], size: 0 },
  wiiware: { title: "WiiWare", aspectRatio: "5/7", games: [] as GameType[], size: 0 },
  ps4: { title: "PS4", aspectRatio: "1/1", games: [] as GameType[], size: 0 },
};

for (const game of games) {
  const key = game.type as keyof typeof gamesByType;

  gamesByType[key].size += game.size;
  gamesByType[key].games.push(game);
}
```

## Scale text width to parent

### Manually with CSS

```html
 <div class="@container w-full">
    <!--
    Get the scaling factor by mesuring the with of the text at 100px and the devide it by 100.
    Apply the text width with "text-[calc(100cqi/3.36)]".
    <div class="font-roboto w-max text-[100px] bg-red-200">GAMES</div>
    -->
    <div class="font-roboto whitespace-nowrap leading-none text-[calc(100cqi/3.36)] bg-blue-100 mt-4">GAMES</div>
  </div>
```

### Automatically with JavaScript

```html
---
import Layout from "../layouts/Layout.astro";
const text = "GAMES 1971";
---

<Layout>
  <div class="@container w-full">
    <h1 id="fit-width" class="text-[calc(100cqi/var(--scale-factor))]">
      {text}
    </h1>
  </div>
</Layout>

<script>
  const heading = document.querySelector<HTMLHeadingElement>("#fit-width");
  const context = document.createElement("canvas").getContext("2d");

  if (!heading || !context) {
    throw new Error("Could not measure the heading text.");
  }

  void document.fonts.ready.then(() => {
    const style = getComputedStyle(heading);
    const referenceSize = 100;
    context.font = `${style.fontStyle} ${style.fontWeight} ${referenceSize}px ${style.fontFamily}`;

    const textWidth = context.measureText(heading.textContent?.trim() ?? "").width;
    const factor = textWidth / referenceSize;

    if (factor <= 0) {
      throw new Error("Could not calculate the heading scale factor.");
    }

    heading.style.setProperty("--scale-factor", factor.toString());
  });
</script>
```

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
