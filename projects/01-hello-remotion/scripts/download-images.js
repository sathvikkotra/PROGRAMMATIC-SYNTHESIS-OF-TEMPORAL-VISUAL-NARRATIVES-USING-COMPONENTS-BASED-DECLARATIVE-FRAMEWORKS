require('dotenv').config();

const fs = require('fs');
const path = require('path');
const axios = require('axios');

const people = require('../src/data/people.json');

const API_KEY = process.env.PEXELS_API_KEY;

const downloadFolder = path.join(__dirname, '../public/backgrounds');

if (!fs.existsSync(downloadFolder)) {
  fs.mkdirSync(downloadFolder, { recursive: true });
}

async function downloadImage(hobby) {
  const fileName = hobby.toLowerCase().replace(/\s+/g, '-') + '.jpg';
  const filePath = path.join(downloadFolder, fileName);

  // Skip if already downloaded
  if (fs.existsSync(filePath)) {
    return `backgrounds/${fileName}`;
  }

  try {
    const search = await axios.get(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(hobby)}&per_page=1`,
      {
        headers: {
          Authorization: API_KEY,
        },
      }
    );

    if (!search.data.photos.length) {
      console.log(`No image found for ${hobby}`);
      return '';
    }

    const imageUrl = search.data.photos[0].src.landscape;

    const response = await axios({
      url: imageUrl,
      method: 'GET',
      responseType: 'stream',
    });

    await new Promise((resolve, reject) => {
      const writer = fs.createWriteStream(filePath);
      response.data.pipe(writer);
      writer.on('finish', resolve);
      writer.on('error', reject);
    });

    console.log(`Downloaded ${fileName}`);
    return `backgrounds/${fileName}`;
  } catch (err) {
    console.error(err.message);
    return '';
  }
}

async function main() {
  for (const person of people) {
    if (!person.hobby) {
      console.log(`Skipping ${person.name} because hobby is missing.`);
      continue;
    }

    const bg = await downloadImage(person.hobby);
    person.background = bg;
  }

  fs.writeFileSync(
    path.join(__dirname, '../src/data/people.json'),
    JSON.stringify(people, null, 2)
  );

  console.log('people.json updated successfully!');
}

main();
