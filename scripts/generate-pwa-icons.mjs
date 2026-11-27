import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const SOURCE = 'src/assets/images/common/brackets.svg';
const OUTPUT = 'public/img/icons';
const BACKGROUND = '#EBF3F5';

const logo = (size) =>
  sharp(SOURCE, { density: 600 })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

const transparent = async (size, name) => {
  await sharp(await logo(size)).toFile(`${OUTPUT}/${name}`);
  console.log(`${OUTPUT}/${name}`);
};

const onBackground = async (size, ratio, name) => {
  const inner = Math.round(size * ratio);
  await sharp({ create: { width: size, height: size, channels: 4, background: BACKGROUND } })
    .composite([{ input: await logo(inner), gravity: 'center' }])
    .png()
    .toFile(`${OUTPUT}/${name}`);
  console.log(`${OUTPUT}/${name}`);
};

await mkdir(OUTPUT, { recursive: true });
await transparent(512, 'icon-512.png');
await onBackground(192, 0.6, 'icon-maskable-192.png');
await onBackground(512, 0.6, 'icon-maskable-512.png');
await onBackground(180, 0.72, 'apple-touch-icon.png');
