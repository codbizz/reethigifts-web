const fs = require('fs');
const path = require('path');

const baseDir = 'public/images/gifts';
const output = [];
let idCounter = 1;

// Map folder names to Category IDs
const categoryMapping = {
    'Apparel': 'apparel',
    'Hoodies': 'apparel',
    'T shirt': 'apparel',
    'Mobile Acce': 'tech',
    'Mobile accessories': 'tech',
    'extra': 'tech',
    'Drinkware & Mugs': 'drinkware',
    'office supply and stationery': 'office',
    'Utilities/Joining Kits Welcome Kits': 'joining',
    'Bags': 'joining',
    'Utilities': 'utility',
    'Seasonal & Special Occasion Gifts': 'seasonal',
    'Company Anniversary Gifts': 'anniversary',
    'clock': 'anniversary',
    'EcoFriendly': 'eco',
    'Company Anniversary Gifts/Lanyard Packs': 'event',
    'Company Anniversary Gifts/Customised Awards Trophies': 'awards'
};

// Map folder names to Subcategory Names
const subcategoryMapping = {
    'Hoodies': 'Hoodies',
    'T shirt': 'T-Shirts',
    'Apparel': 'Apparel', // Fallback
    'Phone Grip': 'Phone Grip',
    'Phone Cover  Case': 'Phone Cover',
    'Wireless Charger': 'Wireless Charger',
    'Power Bank': 'Power Bank',
    'Earbuds Headphones': 'Earbuds',
    'USB Cables': 'USB Cables',
    'Smart Watch': 'Smart Watch Bands',
    'Standard Mugs': 'Standard Mugs',
    'Travel Mugs': 'Travel Mugs',
    'Ceremic mug': 'Ceramic Mugs',
    'Glass Mugs  Beer Glass  Wine Glass': 'Glass Mugs',
    'Water Bottles': 'Water Bottles',
    'Diaries': 'Diaries',
    'Notebooks': 'Notebooks',
    'Pen': 'Pens',
    'Desk Organisers': 'Desk Organisers',
    'Sticky Notes  Pads': 'Sticky Notes',
    'USB Drives': 'USB Drives',
    'Calendars': 'Calendars',
    'Joining Kits Welcome Kits': 'Employee Welcome Kits',
    'Bags': 'Onboarding Bags',
    'Travel acc': 'Travel Accessories',
    'Keychains': 'Keychains',
    'Umbrellas': 'Umbrellas',
    'Christmas-themed Mugs': 'Christmas Special',
    'Cookie Tins  Bakery Hampers': 'Christmas Special',
    'Hampers': 'Christmas Special',
    'Santa GiftBox': 'Christmas Special',
    'candles': 'Christmas Special',
    'chocolate hamper': 'Christmas Special',
    'Christmas Special': 'Christmas Special',
    'New Year & Christmas Special': 'Christmas Special', // Default parent to Christmas if not matched above
    'New Year Gifts': 'New Year Gifts',
    'Customised Awards Trophies': 'Customised Awards',
    'Premium Clocks': 'Premium Clocks',
    'Milestone Frames': 'Milestone Frames',
    'Lanyard Packs': 'Lanyard Packs',
    'Bamboo Speaker': 'Bamboo Speaker',
    'Coconut-Shell Mugs': 'Coconut-Shell Mugs',
    'Mini Indoor Plants': 'Mini Indoor Plants',
    'Plantable Greeting Cards': 'Plantable Greeting Cards',
    'Seed Paper Notebooks': 'Seed Paper Notebooks',
    'Seed Paper Pens & Pencils': 'Seed Paper Pens & Pencils'
};

// Specific sub-path overrides for Category
const specificPathMapping = {
    'Company Anniversary Gifts/Lanyard Packs': 'event',
    'Company Anniversary Gifts/Customised Awards Trophies': 'awards',
    'Utilities/Joining Kits Welcome Kits': 'joining'
};

function getCategoryAndSubcategory(filePath) {
    const relativePath = path.relative(baseDir, filePath);
    const parts = relativePath.split(path.sep);

    let category = 'other';
    let subcategory = null;

    // 1. Determine Category
    // Check specific paths first
    for (const [key, value] of Object.entries(specificPathMapping)) {
        if (relativePath.startsWith(key)) {
            category = value;
            break;
        }
    }

    // Check top-level folders if not found
    if (category === 'other' && parts.length > 0) {
        const topFolder = parts[0];
        if (categoryMapping[topFolder]) {
            category = categoryMapping[topFolder];
        }
    }

    // 2. Determine Subcategory
    // Look for known subcategory folder names in the path
    for (const part of parts) {
        if (subcategoryMapping[part]) {
            subcategory = subcategoryMapping[part];
        }
    }

    // Fallback for subcategory if not found but category is known
    if (!subcategory && category !== 'other') {
        // Try to map based on parent folder if it matches a subcategory key
        const parentFolder = parts[parts.length - 2];
        if (subcategoryMapping[parentFolder]) {
            subcategory = subcategoryMapping[parentFolder];
        }
    }

    return { category, subcategory };
}

function scanDir(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            scanDir(filePath);
        } else {
            if (['.jpg', '.jpeg', '.png', '.webp', '.svg'].includes(path.extname(file).toLowerCase())) {
                const { category, subcategory } = getCategoryAndSubcategory(filePath);
                if (category !== 'other') {
                    const relativePath = path.relative('public', filePath);
                    const productId = idCounter++;
                    output.push({
                        id: productId,
                        image: '/' + relativePath.replace(/\\/g, '/'),
                        alt: `RG-${String(productId).padStart(4, '0')}`,
                        category: category,
                        subcategory: subcategory // Add subcategory field
                    });

                    // Duplicate Calendars and Diaries to New Year Gifts
                    if (['Calendars', 'Diaries', 'Notebooks'].includes(subcategory)) {
                        const newId = idCounter++;
                        output.push({
                            id: newId,
                            image: '/' + relativePath.replace(/\\/g, '/'),
                            alt: `RG-${String(newId).padStart(4, '0')}`,
                            category: 'seasonal',
                            subcategory: 'New Year Gifts'
                        });
                    }

                    // Duplicate Hampers to New Year Gifts
                    if (['Hampers', 'chocolate hamper'].includes(subcategory)) {
                        const newId = idCounter++;
                        output.push({
                            id: newId,
                            image: '/' + relativePath.replace(/\\/g, '/'),
                            alt: `RG-${String(newId).padStart(4, '0')}`,
                            category: 'seasonal',
                            subcategory: 'New Year Gifts'
                        });
                    }
                }
            }
        }
    });
}

scanDir(baseDir);

const content = `export interface Product {
  id: number;
  image: string;
  alt: string;
  category: string;
  subcategory?: string | null;
}

export const allProducts: Product[] = ${JSON.stringify(output, null, 2)};`;

fs.writeFileSync('src/data/products.ts', content);
console.log('Products file generated at src/data/products.ts');
