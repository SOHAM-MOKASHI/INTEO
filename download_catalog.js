const fs = require('fs');
const path = require('path');
const https = require('https');

const lightingImages = [
  "https://images.unsplash.com/photo-1515948725-edac7b5bb0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1627306411131-358d6d0fd2cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1540932239986-30128078f3c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1772611506094-52f20d62d8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1531749086006-778f081e9fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1606170033648-5d55a3edf314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1711107796112-e5b4fe9aa075?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1608128947626-09e25f109c59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1633489640522-cf9dbc63bd12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1636405188904-bc706f07aa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1692153142524-60285a93c249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1653821355736-0c2598d0a63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1626006846694-f0852fa032f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
];

const lightingHierarchy = [
  { title: "Chandeliers", subcategories: ["Classic", "Crystal", "Modern", "Large Feature"] },
  { title: "Pendant Lights", subcategories: ["Single", "Cluster", "Linear"] },
  { title: "Ceiling Lights", subcategories: ["Flush Mount", "Semi Flush", "Designer"] },
  { title: "Wall Lights", subcategories: ["Sconces", "Accent Wall"] },
  { title: "Architectural Lighting", subcategories: ["Cove", "Recessed", "Linear LED"] },
  { title: "Decorative Feature Lighting", subcategories: ["Artistic", "Custom Installations"] },
  { title: "Modern LED Lighting", subcategories: ["Ring", "Geometric", "Contemporary"] },
  { title: "Hospitality Commercial", subcategories: ["Hotels", "Restaurants", "Retail"] },
  { title: "Outdoor Special Installations", subcategories: ["Architectural", "Event Lighting"] }
];

const baseDir = path.join(__dirname, 'lighting_catalog');

async function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => file.close(resolve));
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function build() {
    console.log("Preparing to generate 500 images across categorised folders...");
    if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir);

    console.log("Step 1: Downloading 14 base images...");
    const tempDir = path.join(__dirname, 'temp_base_images');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
    
    for(let i=0; i<lightingImages.length; i++){
        await downloadImage(lightingImages[i], path.join(tempDir, `base_${i}.jpg`));
        process.stdout.write(`.`);
    }
    console.log("\nDownloads complete!");

    console.log("Step 2: Constructing catalog folders...");
    let count = 0;
    for (let i = 0; i < lightingHierarchy.length; i++) {
        const mainCat = lightingHierarchy[i];
        const mainCatDir = path.join(baseDir, mainCat.title.replace(/ /g, '_'));
        if (!fs.existsSync(mainCatDir)) fs.mkdirSync(mainCatDir);
        
        for (let j = 0; j < mainCat.subcategories.length; j++) {
            const subCat = mainCat.subcategories[j];
            const subCatDir = path.join(mainCatDir, subCat.replace(/ /g, '_'));
            if (!fs.existsSync(subCatDir)) fs.mkdirSync(subCatDir);
            
            for (let k = 0; k < 20; k++) {
                const imgIndex = (i + j + k) % lightingImages.length;
                const src = path.join(tempDir, `base_${imgIndex}.jpg`);
                const dest = path.join(subCatDir, `${subCat.replace(/ /g, '_')}_Product_${String(k + 1).padStart(2, '0')}.jpg`);
                fs.copyFileSync(src, dest);
                count++;
            }
        }
    }
    
    console.log("Step 3: Cleaning up...");
    fs.rmSync(tempDir, { recursive: true, force: true });
    console.log(`\nSuccess! Created folders and sorted ${count} images in '/lighting_catalog'.`);
}

build().catch(console.error);