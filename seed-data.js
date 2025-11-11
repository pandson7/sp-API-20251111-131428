const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'prod-001',
    productName: 'Wireless Headphones',
    category: 'Electronics',
    brand: 'TechBrand',
    specifications: {
      batteryLife: '20 hours',
      connectivity: 'Bluetooth 5.0',
      weight: '250g',
      color: 'Black',
      noiseCancellation: true
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-002',
    productName: 'Gaming Laptop',
    category: 'Computers',
    brand: 'GameTech',
    specifications: {
      processor: 'Intel i7-12700H',
      memory: '16GB DDR4',
      storage: '512GB SSD',
      graphics: 'RTX 3060',
      display: '15.6" 144Hz'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-003',
    productName: 'Smart Watch',
    category: 'Wearables',
    brand: 'FitTech',
    specifications: {
      batteryLife: '7 days',
      waterResistance: '50m',
      sensors: ['Heart Rate', 'GPS', 'Accelerometer'],
      compatibility: ['iOS', 'Android'],
      displaySize: '1.4 inches'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-004',
    productName: 'Coffee Maker',
    category: 'Appliances',
    brand: 'BrewMaster',
    specifications: {
      capacity: '12 cups',
      programmable: true,
      autoShutoff: '2 hours',
      filterType: 'Permanent',
      dimensions: '14" x 10" x 12"'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-005',
    productName: 'Running Shoes',
    category: 'Footwear',
    brand: 'SportFlex',
    specifications: {
      material: 'Mesh and synthetic',
      sole: 'Rubber with air cushioning',
      weight: '280g per shoe',
      sizes: ['7', '8', '9', '10', '11', '12'],
      colors: ['Black', 'White', 'Blue', 'Red']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

async function seedData() {
  const tableName = 'ProductSpecifications131428';
  
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: tableName,
        Item: product
      }));
      console.log(`Added product: ${product.productName}`);
    }
    console.log('Sample data seeded successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

seedData();
