#!/usr/bin/env node
// Builds the icons and the share image from the master logos in public/brand.
// The artwork is only cropped to the symbol, scaled and placed, never redrawn.
// Run: node scripts/build-brand-assets.mjs

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const BRAND = path.join(ROOT, "public/brand");
const GOLD = "#C58F1B";

const read = (name) => readFile(path.join(BRAND, name), "utf8");

// The symbol fills the first 200 x 200 units of the horizontal master.
const symbol = (svg) =>
  svg.replace(/<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="1000" height="1000">');

const render = (svg, size) =>
  sharp(Buffer.from(svg), { density: 300 }).resize({ ...size, fit: "inside" }).png().toBuffer();

async function icon(svg, size, symbolSize, background, out) {
  await sharp({ create: { background, channels: 4, height: size, width: size } })
    .composite([{ gravity: "centre", input: await render(svg, { width: symbolSize }) }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(ROOT, out));
}

const goldSymbol = symbol(await read("Richfield_Horizontal_FullColour.svg"));
const whiteSymbol = symbol(await read("Richfield_Horizontal_White.svg"));
const CLEAR = { alpha: 0, b: 0, g: 0, r: 0 };

await icon(goldSymbol, 192, 188, CLEAR, "app/icon.png");
await icon(goldSymbol, 180, 120, "#FFFFFF", "app/apple-icon.png");
await icon(goldSymbol, 192, 128, "#FFFFFF", "public/brand/icon-192.png");
await icon(goldSymbol, 512, 341, "#FFFFFF", "public/brand/icon-512.png");

// Share image: the gold cover style, with the symbol as a faint full circle on
// the right and the white logo clear of it on the left.
const WIDTH = 1200;
const HEIGHT = 630;
const DEVICE = 540;
const device = await sharp(await render(whiteSymbol, { width: DEVICE }))
  .composite([
    {
      blend: "dest-in",
      input: { create: { background: { alpha: 0.2, b: 255, g: 255, r: 255 }, channels: 4, height: DEVICE, width: DEVICE } },
    },
  ])
  .png()
  .toBuffer();
const logo = await render(await read("Richfield_Stacked_White.svg"), { width: 400 });
const { height: logoHeight = 0 } = await sharp(logo).metadata();
await sharp({ create: { background: GOLD, channels: 3, height: HEIGHT, width: WIDTH } })
  .composite([
    { input: device, left: WIDTH - DEVICE - 45, top: (HEIGHT - DEVICE) / 2 },
    { input: logo, left: 110, top: Math.round((HEIGHT - logoHeight) / 2) },
  ])
  .png({ compressionLevel: 9 })
  .toFile(path.join(BRAND, "share-image.png"));
