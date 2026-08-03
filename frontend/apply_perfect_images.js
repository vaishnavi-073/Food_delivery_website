import fs from 'fs';
import path from 'path';

const brainDir = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\9cbe75f7-f39b-4139-a350-55fd8b2bfae8';
const assetsDir = 'c:\\Users\\LENOVO\\Downloads\\mern-food-delivery-app-main\\mern-food-delivery-app-main\\frontend\\src\\assets';

// I generated 9 exact matches before the AI system prevented me from making more images
const preciseImages = {
    'food_1.png': 'img_food_1_1776361751436.png', // Butter Chicken
    'food_2.png': 'img_food_2_1776361769155.png', // Palak Paneer
    'food_3.png': 'img_food_3_1776361786856.png', // Chana Masala
    'food_4.png': 'img_food_4_1776361802482.png', // Dal Makhani
    'food_5.png': 'img_food_5_1776361816520.png', // Chicken Biryani
    'food_6.png': 'img_food_6_1776361832112.png', // Veg Biryani
    'food_7.png': 'img_food_7_1776361847949.png', // Mutton Biryani
    'food_8.png': 'img_food_8_1776361864089.png', // Egg Biryani
    'food_9.png': 'img_food_9_1776361879193.png', // Tandoori Chicken
};

console.log("Applying precisely generated matching images...");

for (const [foodImage, brainImage] of Object.entries(preciseImages)) {
    const srcPath = path.join(brainDir, brainImage);
    const destPath = path.join(assetsDir, foodImage);
    try { 
        fs.copyFileSync(srcPath, destPath); 
        console.log(`Successfully mapped perfect image for ${foodImage}`);
    } catch(e) { 
        console.log(`Missing file for ${foodImage}`); 
    }
}

// Ensure the remaining items don't show mismatched imagery
console.log("Replacing remaining mismatched images with clean labeled placeholders...");
const assetsFile = path.join(assetsDir, 'assets.js');
let data = fs.readFileSync(assetsFile, 'utf8');

// The first 9 are images we actually have
const hasImage = [
    "Butter Chicken", "Palak Paneer", "Chana Masala", "Dal Makhani", 
    "Chicken Biryani", "Veg Biryani", "Mutton Biryani", "Egg Biryani", 
    "Tandoori Chicken"
];

const foodNames = [
    // We start from index 9 (food_10) because 1-9 are already perfect.
    "Paneer Tikka", "Seekh Kebab", "Tandoori Gobi",
    "Pani Puri", "Vada Pav", "Samosa Chaat", "Pav Bhaji",
    "Gulab Jamun", "Rasgulla", "Kaju Katli", "Jalebi",
    "Butter Naan", "Garlic Naan", "Tandoori Roti", "Aloo Paratha",
    "Masala Dosa", "Rava Dosa", "Onion Uthappam", "Plain Dosa",
    "Kadai Paneer", "Shahi Paneer", "Matar Paneer", "Paneer Butter Masala"
];

for (let name of foodNames) {
    const regex = new RegExp(`name: "${name}",\\s*image: [a-zA-Z0-9_]+,`, 'g');
    const safeName = name.replace(/ /g, '+');
    const placeholderStr = `name: "${name}",\n        image: "https://placehold.co/400x300/ff6b6b/ffffff?font=playfair-display&text=${safeName}",`;
    data = data.replace(regex, placeholderStr);
}

fs.writeFileSync(assetsFile, data);
console.log("Cleanup completely processed!");
