const sharp = require('sharp');
const fs = require('fs');

async function roundCorners() {
  const input = './assets/images/splashscreen.png';
  const metadata = await sharp(input).metadata();

  const width = metadata.width;
  const height = metadata.height;
  const r = 22 * (width / 100); // Because in react native it is width=100 and borderRadius=22
  
  const rect = Buffer.from(
    `<svg><rect x="0" y="0" width="${width}" height="${height}" rx="${r}" ry="${r}"/></svg>`
  );

  await sharp(input)
    .composite([{
      input: rect,
      blend: 'dest-in'
    }])
    .toFile('./assets/images/splashscreen_rounded.png');
    
  console.log("Successfully rounded corners!");
}

roundCorners().catch(err => {
  console.error("Error setting rounded corners", err);
});
