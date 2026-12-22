const XLSX = require("xlsx");
const fs = require("fs");

const workbook = XLSX.readFile("./uploads/people.xlsx");
const sheet = workbook.Sheets[workbook.SheetNames[0]];

const rows = XLSX.utils.sheet_to_json(sheet);

// Convert Excel rows into JSON
const people = rows.map((row, index) => ({
  name: row.Name,
  position: row.Position,
  department: row.Department,
  year: row.Year,
  gmail: row.Gmail,
  photo: row.Photo,

  // Automatically assign backgrounds
  background: `bg${(index % 10) + 1}.jpeg`,
}));

// Save JSON
fs.writeFileSync(
  "./src/data/people.json",
  JSON.stringify(people, null, 2)
);

console.log("people.json generated successfully!");
console.log(people);