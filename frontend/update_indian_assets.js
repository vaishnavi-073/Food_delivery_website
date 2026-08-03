import fs from 'fs';
import path from 'path';

const brainDir = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\9cbe75f7-f39b-4139-a350-55fd8b2bfae8';
const assetsDir = 'c:\\Users\\LENOVO\\Downloads\\mern-food-delivery-app-main\\mern-food-delivery-app-main\\frontend\\src\\assets';

const images = {
    curry: 'cat_curry_1776361043394.png',
    biryani: 'cat_biryani_1776361060655.png',
    tandoori: 'cat_tandoori_1776361079083.png',
    streetfood: 'cat_streetfood_1776361093939.png',
    sweets: 'cat_sweets_1776361113695.png',
    breads: 'cat_breads_1776361129552.png',
    dosa: 'cat_dosa_1776361143300.png',
    paneer: 'cat_paneer_1776361158488.png'
};

const map = [
    { cat: 'curry', menu: 'menu_1.png', foods: ['food_1.png', 'food_2.png', 'food_3.png', 'food_4.png'] },
    { cat: 'biryani', menu: 'menu_2.png', foods: ['food_5.png', 'food_6.png', 'food_7.png', 'food_8.png'] },
    { cat: 'tandoori', menu: 'menu_3.png', foods: ['food_9.png', 'food_10.png', 'food_11.png', 'food_12.png'] },
    { cat: 'streetfood', menu: 'menu_4.png', foods: ['food_13.png', 'food_14.png', 'food_15.png', 'food_16.png'] },
    { cat: 'sweets', menu: 'menu_5.png', foods: ['food_17.png', 'food_18.png', 'food_19.png', 'food_20.png'] },
    { cat: 'breads', menu: 'menu_6.png', foods: ['food_21.png', 'food_22.png', 'food_23.png', 'food_24.png'] },
    { cat: 'dosa', menu: 'menu_7.png', foods: ['food_25.png', 'food_26.png', 'food_27.png', 'food_28.png'] },
    { cat: 'paneer', menu: 'menu_8.png', foods: ['food_29.png', 'food_30.png', 'food_31.png', 'food_32.png'] },
];

console.log("Copying beautiful high-res Indian food images...");
for (const entry of map) {
    const srcPath = path.join(brainDir, images[entry.cat]);
    const menuDest = path.join(assetsDir, entry.menu);
    try { fs.copyFileSync(srcPath, menuDest); } catch(e) { console.log(e); }
    
    for (const food of entry.foods) {
        const dest = path.join(assetsDir, food);
        try { fs.copyFileSync(srcPath, dest); } catch(e) { console.log(e); }
    }
}

console.log("Updating prices to Indian scale in assets.js...");
const assetsPath = path.join(assetsDir, 'assets.js');
let data = fs.readFileSync(assetsPath, 'utf8');
data = data.replace(/price: (\d+)/g, (match, p1) => {
    return `price: ${parseInt(p1) * 20}`; // Multiply to get ~ Rs 200 to 400 range Wait, 15*20 = 300
});
fs.writeFileSync(assetsPath, data);

console.log("Updates completed! The images and prices have been successfully synced to the Indian menu.");
