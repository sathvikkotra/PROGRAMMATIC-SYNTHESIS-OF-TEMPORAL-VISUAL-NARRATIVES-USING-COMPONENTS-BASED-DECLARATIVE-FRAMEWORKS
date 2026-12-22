const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");
const path = require("path");

const videoFolder = "./uploads/videos";
const frameFolder = "./uploads/frames";

if (!fs.existsSync(frameFolder)) {
    fs.mkdirSync(frameFolder, { recursive: true });
}

const videos = fs.readdirSync(videoFolder);

videos.forEach((file) => {
    if (!file.endsWith(".mp4")) return;

    const input = path.join(videoFolder, file);

    const output = path.join(
        frameFolder,
        file.replace(".mp4", ".png")
    );

    ffmpeg(input)
        .screenshots({
            timestamps: ["0"],
            filename: path.basename(output),
            folder: frameFolder,
            size: "1080x?"
        })
        .on("end", () => {
            console.log(`✅ Frame extracted: ${file}`);
        })
        .on("error", (err) => {
            console.log(`❌ ${file}`);
            console.log(err.message);
        });
});