const XLSX = require("xlsx");
const fs = require("fs-extra");
const path = require("path");

const excelPath = "./uploads/people.xlsx";
const imagesFolder = "./uploads/images";
const outputJson = "./src/data/people.json";

// Read Excel
const workbook = XLSX.readFile(excelPath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const people = XLSX.utils.sheet_to_json(sheet);

console.log("\nChecking images...\n");

people.forEach((person) => {
  const name = person.Name;

  const extensions = [".png", ".jpg", ".jpeg"];

  let imageFound = false;

  for (const ext of extensions) {
    const imagePath = path.join(imagesFolder, `${name}${ext}`);

    if (fs.existsSync(imagePath)) {
      imageFound = true;
      break;
    }
  }

  if (imageFound) {
    console.log(`✅ ${name}`);
  } else {
    console.log(`❌ ${name} (Image Missing)`);
  }
});

// Generate JSON
fs.writeJsonSync(outputJson, people, { spaces: 2 });

console.log("\npeople.json generated successfully!");