import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Correct absolute paths
const brainDir = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\1ce91a48-48e2-45de-9c13-4e568202efef';
const assetsDir = path.join(__dirname, 'src', 'assets');

console.log("Preparing to sync FoodieHub authentic images...");

// Mapping my generated filenames to the project filenames
const preciseImages = {
    'logo.png': 'foodiehub_logo_1776706055553.png',
    'food_1.png': 'foodiehub_butter_chicken_1776706479479.png',
    'food_2.png': 'foodiehub_palak_paneer_1776706596221.png',
    'food_3.png': 'foodiehub_chana_masala_1776708155633.png',
    'food_4.png': 'foodiehub_dal_makhani_1776708173622.png',
    'food_5.png': 'foodiehub_chicken_biryani_1776706612534.png',
    'food_6.png': 'foodiehub_veg_biryani_1776706629000.png',
    'food_7.png': 'foodiehub_mutton_biryani_1776708190091.png',
    'food_8.png': 'foodiehub_egg_biryani_1776708206947.png',
    'food_9.png': 'foodiehub_tandoori_chicken_1776708266054.png',
    'food_10.png': 'foodiehub_paneer_tikka_1776708281670.png',
    'food_11.png': 'foodiehub_seekh_kebab_11_unique_1776707553813.png',
    'food_12.png': 'foodiehub_tandoori_gobi_12_unique_1776707612422.png',
    'food_13.png': 'foodiehub_pani_puri_1776708296624.png'
};

let successCount = 0;

for (const [projectImage, brainImage] of Object.entries(preciseImages)) {
    const srcPath = path.join(brainDir, brainImage);
    const destPath = path.join(assetsDir, projectImage);
    try {
        if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, destPath);
            console.log(`Successfully mapped perfect image for ${projectImage}`);
            successCount++;
        } else {
            console.error(`ERROR: Could not find generated image: ${srcPath}`);
        }
    } catch(e) {
        console.error(`Failed to copy ${projectImage}:`, e.message);
    }
}

console.log(`\nSync completed! Total successfully synced authentic images: ${successCount} / ${Object.keys(preciseImages).length}`);
console.log("Please refresh your browser. The FoodieHub logo and perfect dishes 1-13 should now appear!");
