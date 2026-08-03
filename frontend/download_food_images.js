import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.join(__dirname, 'src', 'assets');

const urls = {
  'food_14.png': 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Vada_Pav-Indian_street_food.JPG',
  'food_15.png': 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Samosa_chaat.jpg',
  'food_16.png': 'https://upload.wikimedia.org/wikipedia/commons/4/4a/BOMBAY_PAV_BHAJI.jpg',
  'food_17.png': 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Gulab_jamun_%28bright%29.jpg',
  'food_18.png': 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Rasgulla_from_Bikaram_Chandhmal.jpg',
  'food_19.png': 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Kaju_Katli.jpg',
  'food_20.png': 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Awadhi_jalebi.JPG',
  'food_21.png': 'https://upload.wikimedia.org/wikipedia/commons/9/94/Naan_in_India.jpg',
  'food_22.png': 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Garlic_Naan.jpg',
  'food_23.png': 'https://upload.wikimedia.org/wikipedia/commons/8/87/Tandoori_roti.jpg',
  'food_24.png': 'https://upload.wikimedia.org/wikipedia/commons/5/54/Aloo_Paratha_also_known_as_Batatay_Jo_Phulko.jpg',
  'food_25.png': 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Dosa_at_Sri_Ganesh_Bhavan_Idli_Shop.jpg',
  'food_26.png': 'https://upload.wikimedia.org/wikipedia/commons/3/34/Rava_Dosa.jpg',
  'food_27.png': 'https://upload.wikimedia.org/wikipedia/commons/0/05/Onion_Uttapam.jpg',
  'food_28.png': 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Dosa_and_ghee.jpg',
  'food_29.png': 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Kadai_Paneer_Indian_Food.jpg',
  'food_30.png': 'https://upload.wikimedia.org/wikipedia/commons/d/da/Shahi_paneer.jpg',
  'food_31.png': 'https://upload.wikimedia.org/wikipedia/commons/8/83/Matar_paneer.jpg',
  'food_32.png': 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Paneer_Butter_Masala_ready_to_serve.jpg'
};

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                return resolve(download(response.headers.location, dest));
            }
            const file = fs.createWriteStream(dest);
            response.pipe(file);
            file.on('finish', () => { file.close(); resolve(); });
        }).on('error', (err) => { fs.unlink(dest, () => {}); reject(err); });
    });
};

async function sync() {
    console.log("Downloading proper high-resolution images for the rest of the list...");
    for (const [filename, url] of Object.entries(urls)) {
        try {
            await download(url, path.join(assetsDir, filename));
            console.log(`Downloaded ${filename} successfully!`);
        } catch (e) {
            console.error(`Failed to download ${filename}: `, e);
        }
    }
    console.log("All done! The proper images have been saved. Please refresh the website.");
}

sync();
