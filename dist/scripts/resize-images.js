import sharp from "sharp";
import { glob } from "glob";
import path from "path";
const sizes = [
    { suffix: "-mb", width: 640 },
    { suffix: "", width: 1920 },
];
(async () => {
    const inputDir = path.join(process.cwd(), "public/hero");
    const files = glob.sync(path.join(inputDir, "hero-*.jpg"));
    for (const file of files) {
        const { name, ext } = path.parse(file);
        for (const { suffix, width } of sizes) {
            const outName = `${name.replace(/-mb$/, "")}${suffix}${ext}`;
            const outPath = path.join(inputDir, outName);
            await sharp(file).resize(width).toFile(outPath);
            console.log(`Generated ${outPath}`);
        }
    }
})();
