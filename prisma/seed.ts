import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const products: { name: string; category: string; imageUrl?: string }[] = [

  // ── HOME APPLIANCES ──────────────────────────────────

  // Refrigerators
  { name: "LG Refrigerator",        category: "Refrigerators" },
  { name: "Samsung Refrigerator",   category: "Refrigerators" },
  { name: "Whirlpool Refrigerator", category: "Refrigerators" },
  { name: "Godrej Refrigerator",    category: "Refrigerators" },
  { name: "Haier Refrigerator",     category: "Refrigerators" },
  { name: "Panasonic Refrigerator", category: "Refrigerators" },

  // Washing Machines
  { name: "Bosch Washing Machine",     category: "Washing Machines" },
  { name: "IFB Washing Machine",       category: "Washing Machines" },
  { name: "LG Washing Machine",        category: "Washing Machines" },
  { name: "Samsung Washing Machine",   category: "Washing Machines" },
  { name: "Whirlpool Washing Machine", category: "Washing Machines" },
  { name: "Godrej Washing Machine",    category: "Washing Machines" },

  // Air Conditioners
  { name: "Voltas Air Conditioner",   category: "Air Conditioners" },
  { name: "LG Air Conditioner",       category: "Air Conditioners" },
  { name: "Samsung Air Conditioner",  category: "Air Conditioners" },
  { name: "Blue Star Air Conditioner",category: "Air Conditioners" },
  { name: "Hitachi Air Conditioner",  category: "Air Conditioners" },
  { name: "Daikin Air Conditioner",   category: "Air Conditioners" },

  // Microwave Ovens
  { name: "IFB Microwave Oven",           category: "Microwave Ovens" },
  { name: "Samsung Microwave Oven",       category: "Microwave Ovens" },
  { name: "LG Microwave Oven",            category: "Microwave Ovens" },
  { name: "Panasonic Microwave Oven",     category: "Microwave Ovens" },
  { name: "Morphy Richards Microwave",    category: "Microwave Ovens" },

  // Water Purifiers
  { name: "Kent Water Purifier",              category: "Water Purifiers" },
  { name: "Aquaguard Water Purifier",         category: "Water Purifiers" },
  { name: "Pureit Water Purifier",            category: "Water Purifiers" },
  { name: "Livpure Water Purifier",           category: "Water Purifiers" },
  { name: "Blue Star Water Purifier",         category: "Water Purifiers" },

  // Kitchen Appliances
  { name: "Preethi Mixer Grinder",        category: "Kitchen Appliances" },
  { name: "Bajaj Mixer Grinder",          category: "Kitchen Appliances" },
  { name: "Philips Mixer Grinder",        category: "Kitchen Appliances" },
  { name: "Sujata Mixer Grinder",         category: "Kitchen Appliances" },
  { name: "Philips Juicer",               category: "Kitchen Appliances" },
  { name: "Havells Juicer",               category: "Kitchen Appliances" },
  { name: "Morphy Richards Juicer",       category: "Kitchen Appliances" },
  { name: "Bosch Food Processor",         category: "Kitchen Appliances" },
  { name: "Philips Food Processor",       category: "Kitchen Appliances" },
  { name: "Kenwood Food Processor",       category: "Kitchen Appliances" },
  { name: "Bajaj Electric Kettle",        category: "Kitchen Appliances" },
  { name: "Morphy Richards Electric Kettle", category: "Kitchen Appliances" },
  { name: "Havells Electric Kettle",      category: "Kitchen Appliances" },

  // Vacuum Cleaners
  { name: "Dyson Vacuum Cleaner",         category: "Vacuum Cleaners" },
  { name: "Eureka Forbes Vacuum Cleaner", category: "Vacuum Cleaners" },
  { name: "Philips Vacuum Cleaner",       category: "Vacuum Cleaners" },
  { name: "Bajaj Vacuum Cleaner",         category: "Vacuum Cleaners" },
  { name: "Karcher Vacuum Cleaner",       category: "Vacuum Cleaners" },

  // Water Heaters & Geysers
  { name: "Bajaj Water Heater",    category: "Water Heaters & Geysers" },
  { name: "AO Smith Water Heater", category: "Water Heaters & Geysers" },
  { name: "Havells Water Heater",  category: "Water Heaters & Geysers" },
  { name: "V-Guard Geyser",        category: "Water Heaters & Geysers" },
  { name: "Racold Geyser",         category: "Water Heaters & Geysers" },

  // Electric Fans
  { name: "Crompton Electric Fan", category: "Electric Fans" },
  { name: "Havells Electric Fan",  category: "Electric Fans" },
  { name: "Usha Electric Fan",     category: "Electric Fans" },
  { name: "Orient Electric Fan",   category: "Electric Fans" },
  { name: "Bajaj Electric Fan",    category: "Electric Fans" },

  // Televisions & Smart TVs
  { name: "Sony Smart TV",     category: "Televisions & Smart TVs" },
  { name: "Samsung Smart TV",  category: "Televisions & Smart TVs" },
  { name: "LG Smart TV",       category: "Televisions & Smart TVs" },
  { name: "Xiaomi Mi TV",      category: "Televisions & Smart TVs" },
  { name: "Panasonic Smart TV",category: "Televisions & Smart TVs" },
  { name: "OnePlus Smart TV",  category: "Televisions & Smart TVs" },

  // ── HARDWARE ─────────────────────────────────────────

  // Computer Hardware
  { name: "Intel Processor",          category: "Computer Hardware" },
  { name: "AMD Processor",            category: "Computer Hardware" },
  { name: "ASUS Motherboard",         category: "Computer Hardware" },
  { name: "Gigabyte Motherboard",     category: "Computer Hardware" },
  { name: "MSI Motherboard",          category: "Computer Hardware" },
  { name: "Corsair RAM",              category: "Computer Hardware" },
  { name: "Kingston RAM",             category: "Computer Hardware" },
  { name: "Crucial RAM",              category: "Computer Hardware" },
  { name: "Western Digital HDD",      category: "Computer Hardware" },
  { name: "Seagate HDD",              category: "Computer Hardware" },
  { name: "Samsung SSD",              category: "Computer Hardware" },
  { name: "Kingston SSD",             category: "Computer Hardware" },
  { name: "NVIDIA Graphics Card",     category: "Computer Hardware" },
  { name: "AMD Graphics Card",        category: "Computer Hardware" },
  { name: "Corsair PSU",              category: "Computer Hardware" },
  { name: "Cooler Master PSU",        category: "Computer Hardware" },
  { name: "Dell Monitor",             category: "Computer Hardware" },
  { name: "LG Monitor",               category: "Computer Hardware" },
  { name: "Samsung Monitor",          category: "Computer Hardware" },
  { name: "Acer Monitor",             category: "Computer Hardware" },
  { name: "Logitech Keyboard",        category: "Computer Hardware" },
  { name: "Razer Keyboard",           category: "Computer Hardware" },
  { name: "Corsair Keyboard",         category: "Computer Hardware" },
  { name: "Logitech Mouse",           category: "Computer Hardware" },
  { name: "Razer Mouse",              category: "Computer Hardware" },
  { name: "Corsair Cabinet",          category: "Computer Hardware" },
  { name: "Cooler Master Cabinet",    category: "Computer Hardware" },
  { name: "Cooler Master CPU Cooler", category: "Computer Hardware" },

  // Hand Tools & Power Tools
  { name: "Stanley Hammer",          category: "Hand Tools & Power Tools" },
  { name: "Bosch Screwdriver Set",   category: "Hand Tools & Power Tools" },
  { name: "Taparia Wrench Set",      category: "Hand Tools & Power Tools" },
  { name: "Black+Decker Pliers",     category: "Hand Tools & Power Tools" },
  { name: "Bosch Power Drill",       category: "Hand Tools & Power Tools" },
  { name: "Makita Angle Grinder",    category: "Hand Tools & Power Tools" },
  { name: "Dewalt Power Drill",      category: "Hand Tools & Power Tools" },
  { name: "Black+Decker Jigsaw",     category: "Hand Tools & Power Tools" },

  // Locks & Fittings
  { name: "Godrej Padlock",    category: "Locks & Fittings" },
  { name: "Yale Lock",         category: "Locks & Fittings" },
  { name: "Dorma Door Lock",   category: "Locks & Fittings" },
  { name: "Hettich Hinges",    category: "Locks & Fittings" },
  { name: "Hafele Handle Set", category: "Locks & Fittings" },
  { name: "Finolex Pipes",     category: "Locks & Fittings" },
  { name: "Astral Pipe Fittings", category: "Locks & Fittings" },

  // Electrical Hardware
  { name: "Havells Switches",         category: "Electrical Hardware" },
  { name: "Anchor Sockets",           category: "Electrical Hardware" },
  { name: "Schneider MCB",            category: "Electrical Hardware" },
  { name: "Legrand Switch Board",     category: "Electrical Hardware" },

  // Paints & Coatings
  { name: "Asian Paints Interior",  category: "Paints & Coatings" },
  { name: "Berger Exterior Paint",  category: "Paints & Coatings" },
  { name: "Dulux Paint",            category: "Paints & Coatings" },
  { name: "Nerolac Paint",          category: "Paints & Coatings" },

  // ── ELECTRONICS ──────────────────────────────────────

  // Smartphones & Tablets
  { name: "Samsung Smartphone",   category: "Smartphones & Tablets" },
  { name: "Apple iPhone",         category: "Smartphones & Tablets" },
  { name: "Xiaomi Smartphone",    category: "Smartphones & Tablets" },
  { name: "OnePlus Smartphone",   category: "Smartphones & Tablets" },
  { name: "Realme Smartphone",    category: "Smartphones & Tablets" },
  { name: "Vivo Smartphone",      category: "Smartphones & Tablets" },
  { name: "Apple iPad",           category: "Smartphones & Tablets" },
  { name: "Samsung Tablet",       category: "Smartphones & Tablets" },
  { name: "Lenovo Tablet",        category: "Smartphones & Tablets" },
  { name: "Apple Watch",          category: "Smartphones & Tablets" },
  { name: "Samsung Galaxy Watch", category: "Smartphones & Tablets" },
  { name: "Noise Smartwatch",     category: "Smartphones & Tablets" },
  { name: "Amazfit Smartwatch",   category: "Smartphones & Tablets" },
  { name: "Anker Power Bank",     category: "Smartphones & Tablets" },
  { name: "Mi Power Bank",        category: "Smartphones & Tablets" },
  { name: "Ambrane Power Bank",   category: "Smartphones & Tablets" },

  // Laptops & Desktops
  { name: "Dell Laptop",          category: "Laptops & Desktops" },
  { name: "HP Laptop",            category: "Laptops & Desktops" },
  { name: "Lenovo Laptop",        category: "Laptops & Desktops" },
  { name: "Apple MacBook",        category: "Laptops & Desktops" },
  { name: "ASUS Laptop",          category: "Laptops & Desktops" },
  { name: "Acer Laptop",          category: "Laptops & Desktops" },
  { name: "HP Desktop",           category: "Laptops & Desktops" },
  { name: "Dell Desktop",         category: "Laptops & Desktops" },
  { name: "HP Printer",           category: "Laptops & Desktops" },
  { name: "Canon Printer",        category: "Laptops & Desktops" },
  { name: "Epson Printer",        category: "Laptops & Desktops" },
  { name: "Brother Printer",      category: "Laptops & Desktops" },
  { name: "WD External HDD",      category: "Laptops & Desktops" },
  { name: "Seagate External SSD", category: "Laptops & Desktops" },

  // Audio Devices
  { name: "Sony Headphones",         category: "Audio Devices" },
  { name: "JBL Earphones",           category: "Audio Devices" },
  { name: "Boat Earbuds",            category: "Audio Devices" },
  { name: "Sennheiser Headphones",   category: "Audio Devices" },
  { name: "Apple AirPods",           category: "Audio Devices" },
  { name: "Skullcandy Earphones",    category: "Audio Devices" },
  { name: "JBL Bluetooth Speaker",   category: "Audio Devices" },
  { name: "Sony Bluetooth Speaker",  category: "Audio Devices" },
  { name: "Bose Speaker",            category: "Audio Devices" },
  { name: "Boat Speaker",            category: "Audio Devices" },
  { name: "Bose Home Theatre",       category: "Audio Devices" },
  { name: "Yamaha Home Theatre",     category: "Audio Devices" },

  // Cameras & Photography
  { name: "Canon DSLR Camera",     category: "Cameras & Photography" },
  { name: "Nikon DSLR Camera",     category: "Cameras & Photography" },
  { name: "Sony Mirrorless Camera",category: "Cameras & Photography" },
  { name: "Fujifilm Camera",       category: "Cameras & Photography" },
  { name: "GoPro Action Camera",   category: "Cameras & Photography" },
  { name: "DJI Drone",             category: "Cameras & Photography" },

  // Networking & Smart Home
  { name: "TP-Link Router",       category: "Networking & Smart Home" },
  { name: "Netgear Router",       category: "Networking & Smart Home" },
  { name: "D-Link Modem",         category: "Networking & Smart Home" },
  { name: "Asus Router",          category: "Networking & Smart Home" },
  { name: "Amazon Echo",          category: "Networking & Smart Home" },
  { name: "Google Nest Hub",      category: "Networking & Smart Home" },
  { name: "Mi Smart Home Hub",    category: "Networking & Smart Home" },
  { name: "Philips Hue Lights",   category: "Networking & Smart Home" },

  // Personal Care Electronics
  { name: "Philips Electric Shaver",    category: "Personal Care Electronics" },
  { name: "Braun Electric Shaver",      category: "Personal Care Electronics" },
  { name: "Philips Trimmer",            category: "Personal Care Electronics" },
  { name: "Havells Trimmer",            category: "Personal Care Electronics" },
  { name: "Philips Hair Dryer",         category: "Personal Care Electronics" },
  { name: "Remington Hair Straightener",category: "Personal Care Electronics" },
  { name: "Vega Hair Dryer",            category: "Personal Care Electronics" },
  { name: "Philips Electric Toothbrush",category: "Personal Care Electronics" },
  { name: "Oral-B Electric Toothbrush", category: "Personal Care Electronics" },

  // ── SPORTS ───────────────────────────────────────────

  // Cricket
  { name: "SG Cricket Bat",       category: "Cricket" },
  { name: "MRF Cricket Bat",      category: "Cricket" },
  { name: "SS Cricket Bat",       category: "Cricket" },
  { name: "Kookaburra Cricket Ball", category: "Cricket" },
  { name: "SG Cricket Helmet",    category: "Cricket" },
  { name: "Adidas Cricket Shoes", category: "Cricket" },
  { name: "SG Batting Gloves",    category: "Cricket" },
  { name: "SG Batting Pads",      category: "Cricket" },

  // Football
  { name: "Nike Football",         category: "Football" },
  { name: "Adidas Football",       category: "Football" },
  { name: "Nivia Football",        category: "Football" },
  { name: "Puma Football Boots",   category: "Football" },
  { name: "Nike Football Boots",   category: "Football" },
  { name: "Adidas Shin Guards",    category: "Football" },
  { name: "Cosco Goalkeeper Gloves", category: "Football" },

  // Badminton
  { name: "Yonex Badminton Racket",  category: "Badminton" },
  { name: "Li-Ning Badminton Racket",category: "Badminton" },
  { name: "Victor Badminton Racket", category: "Badminton" },
  { name: "Yonex Shuttlecocks",      category: "Badminton" },
  { name: "Cosco Shuttlecocks",      category: "Badminton" },
  { name: "Yonex Badminton Shoes",   category: "Badminton" },

  // Tennis & Table Tennis
  { name: "Wilson Tennis Racket",    category: "Tennis & Table Tennis" },
  { name: "Head Tennis Racket",      category: "Tennis & Table Tennis" },
  { name: "Babolat Tennis Racket",   category: "Tennis & Table Tennis" },
  { name: "Yonex Tennis Racket",     category: "Tennis & Table Tennis" },
  { name: "Stag Table Tennis Bat",   category: "Tennis & Table Tennis" },
  { name: "Butterfly TT Bat",        category: "Tennis & Table Tennis" },
  { name: "Donic Table Tennis Bat",  category: "Tennis & Table Tennis" },

  // Hockey
  { name: "Grays Hockey Stick",  category: "Hockey" },
  { name: "TK Hockey Stick",     category: "Hockey" },
  { name: "Adidas Hockey Stick", category: "Hockey" },
  { name: "Adidas Hockey Shoes", category: "Hockey" },
  { name: "Grays Hockey Gloves", category: "Hockey" },

  // Running & Athletics
  { name: "Nike Running Shoes",     category: "Running & Athletics" },
  { name: "Adidas Running Shoes",   category: "Running & Athletics" },
  { name: "Puma Running Shoes",     category: "Running & Athletics" },
  { name: "Reebok Running Shoes",   category: "Running & Athletics" },
  { name: "Decathlon Track Shoes",  category: "Running & Athletics" },
  { name: "Fitbit Fitness Band",    category: "Running & Athletics" },
  { name: "Garmin Fitness Watch",   category: "Running & Athletics" },

  // Gym & Workout
  { name: "PowerMax Dumbbells",      category: "Gym & Workout" },
  { name: "Fitkit Kettlebells",      category: "Gym & Workout" },
  { name: "Decathlon Resistance Bands", category: "Gym & Workout" },
  { name: "PowerMax Treadmill",      category: "Gym & Workout" },
  { name: "Cockatoo Exercise Bike",  category: "Gym & Workout" },
  { name: "Body Sculpture Bench",    category: "Gym & Workout" },
  { name: "Decathlon Weight Plates", category: "Gym & Workout" },

  // Swimming
  { name: "Speedo Swimming Goggles", category: "Swimming" },
  { name: "Arena Swim Cap",          category: "Swimming" },
  { name: "TYR Swimwear",            category: "Swimming" },
  { name: "Decathlon Kickboard",     category: "Swimming" },
  { name: "Speedo Swimwear",         category: "Swimming" },

  // Cycling
  { name: "Hero Bicycle",           category: "Cycling" },
  { name: "Montra Bicycle",         category: "Cycling" },
  { name: "Firefox Bicycle",        category: "Cycling" },
  { name: "Btwin Bicycle",          category: "Cycling" },
  { name: "Trek Bicycle",           category: "Cycling" },
  { name: "Decathlon Cycle Helmet", category: "Cycling" },
  { name: "Decathlon Cycling Gloves", category: "Cycling" },

  // Indoor Games & Yoga
  { name: "Synco Carrom Board",      category: "Indoor Games & Yoga" },
  { name: "Classic Chess Set",       category: "Indoor Games & Yoga" },
  { name: "Gabriels Snooker Set",    category: "Indoor Games & Yoga" },
  { name: "Decathlon Yoga Mat",      category: "Indoor Games & Yoga" },
  { name: "Reebok Yoga Mat",         category: "Indoor Games & Yoga" },
  { name: "Adidas Yoga Mat",         category: "Indoor Games & Yoga" },

  // ── PERSONAL ACCESSORIES ─────────────────────────────

  // Watches & Sunglasses
  { name: "Titan Watch",       category: "Watches & Sunglasses" },
  { name: "Fastrack Watch",    category: "Watches & Sunglasses" },
  { name: "Casio Watch",       category: "Watches & Sunglasses" },
  { name: "Fossil Watch",      category: "Watches & Sunglasses" },
  { name: "Timex Watch",       category: "Watches & Sunglasses" },
  { name: "Ray-Ban Sunglasses",category: "Watches & Sunglasses" },
  { name: "Fastrack Sunglasses",category: "Watches & Sunglasses" },
  { name: "Polaroid Sunglasses",category: "Watches & Sunglasses" },
  { name: "Vogue Sunglasses",  category: "Watches & Sunglasses" },

  // Bags & Luggage
  { name: "Wildcraft Backpack",           category: "Bags & Luggage" },
  { name: "American Tourister Backpack",  category: "Bags & Luggage" },
  { name: "Skybags Backpack",             category: "Bags & Luggage" },
  { name: "Fastrack Handbag",             category: "Bags & Luggage" },
  { name: "Puma Sling Bag",               category: "Bags & Luggage" },
  { name: "Samsonite Suitcase",           category: "Bags & Luggage" },
  { name: "American Tourister Suitcase",  category: "Bags & Luggage" },
  { name: "VIP Luggage",                  category: "Bags & Luggage" },
  { name: "Safari Trolley Bag",           category: "Bags & Luggage" },

  // Tech Accessories
  { name: "Boat Earphones",            category: "Tech Accessories" },
  { name: "Realme Earbuds",            category: "Tech Accessories" },
  { name: "Mi Charging Cable",         category: "Tech Accessories" },
  { name: "Anker Charger",             category: "Tech Accessories" },
  { name: "Portronics Power Bank",     category: "Tech Accessories" },
  { name: "Spigen Phone Case",         category: "Tech Accessories" },
  { name: "OtterBox Phone Cover",      category: "Tech Accessories" },
  { name: "Mi Screen Protector",       category: "Tech Accessories" },

  // Stationery & Essentials
  { name: "Reynolds Pen Set",        category: "Stationery & Essentials" },
  { name: "Cello Pens",              category: "Stationery & Essentials" },
  { name: "Camlin Art Kit",          category: "Stationery & Essentials" },
  { name: "Classmate Notebook",      category: "Stationery & Essentials" },
  { name: "Parker Pen",              category: "Stationery & Essentials" },
  { name: "Milton Water Bottle",     category: "Stationery & Essentials" },
  { name: "Cello Water Bottle",      category: "Stationery & Essentials" },
  { name: "Titan Eyeglasses",        category: "Stationery & Essentials" },
  { name: "Lenskart Eyewear",        category: "Stationery & Essentials" },

  // Fitness Accessories
  { name: "Fitbit Fitness Band",       category: "Fitness Accessories" },
  { name: "Xiaomi Mi Band",            category: "Fitness Accessories" },
  { name: "Noise Fitness Band",        category: "Fitness Accessories" },
  { name: "Garmin GPS Watch",          category: "Fitness Accessories" },
  { name: "Decathlon Gym Bag",         category: "Fitness Accessories" },
  { name: "Nike Gym Gloves",           category: "Fitness Accessories" },
  { name: "Wildcraft Water Bottle",    category: "Fitness Accessories" },
  { name: "Decathlon Exercise Band",   category: "Fitness Accessories" },
];

async function main() {
  console.log(`🌱 Seeding ${products.length} products…`);

  let created = 0;

  for (const product of products) {
    await db.product.upsert({
      where: {
        // upsert by name+category to avoid duplicates on re-run
        name_category: {
          name:     product.name,
          category: product.category,
        },
      },
      update: {},
      create: product,
    });
    created++;
  }

  console.log(`✅ Done! ${created} products seeded.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());