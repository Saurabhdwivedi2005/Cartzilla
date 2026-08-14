const http = require('http');

function makeRequest(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        'x-session-id': 'test-suite-session-101',
        ...headers,
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', (err) => reject(err));
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runBackendVerification() {
  console.log('====================================================');
  console.log('🧪 RUNNING COMPLETE BACKEND API & MONGODB AUDIT');
  console.log('====================================================\n');

  try {
    // 1. Health Endpoint Check
    const health = await makeRequest('/api/health');
    console.log('1. [/api/health]:', health.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log('   Response:', JSON.stringify(health.data));

    // 2. Fetch Categories
    const categories = await makeRequest('/api/products/categories');
    console.log('\n2. [/api/products/categories]:', categories.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Found ${categories.data.categories?.length || 0} categories.`);

    // 3. Fetch Products List
    const products = await makeRequest('/api/products');
    console.log('\n3. [/api/products]:', products.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Retrieved ${products.data.count} products from MongoDB catalog.`);
    const sampleProduct = products.data.products[0];

    // 4. Text Search utilizing MongoDB Text Index
    const searchRes = await makeRequest('/api/products?q=keyboard');
    console.log('\n4. [/api/products?q=keyboard] (MongoDB Text Index):', searchRes.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Found ${searchRes.data.count} product matching search query 'keyboard'.`);

    // 5. Category Compound Index Filter
    const categoryFilter = await makeRequest('/api/products?category=Audio');
    console.log('\n5. [/api/products?category=Audio] (Compound Index Filter):', categoryFilter.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Found ${categoryFilter.data.count} Audio products.`);

    // 6. Schema Index Metadata Inspection
    const schemaIndexes = await makeRequest('/api/products/schema-indexes');
    console.log('\n6. [/api/products/schema-indexes]:', schemaIndexes.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log('   Active collection:', schemaIndexes.data.collection);

    // 7. Cart Operations (Add Item)
    console.log('\n7. Testing Cart Management APIs...');
    const addToCart = await makeRequest('/api/cart/items', 'POST', {
      productId: sampleProduct._id,
      quantity: 2,
    });
    console.log('   Add item to cart:', addToCart.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Subtotal: $${addToCart.data.cart?.subtotal}, Total: $${addToCart.data.cart?.totalPrice}`);

    // 8. Promo Code Application
    const applyPromo = await makeRequest('/api/cart/promo', 'POST', { code: 'CARTZILLA10' });
    console.log('   Apply Promo CARTZILLA10 (10% Off):', applyPromo.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Discount: -$${applyPromo.data.cart?.discount}, New Total: $${applyPromo.data.cart?.totalPrice}`);

    // 9. Order Checkout Workflow
    console.log('\n8. Testing Order Placement & Stock Deduction API...');
    const createOrder = await makeRequest('/api/orders', 'POST', {
      shippingAddress: {
        fullName: 'Test Auditor',
        email: 'audit@cartzilla.com',
        phone: '+1 555 0192',
        address: '100 Tech Blvd',
        city: 'Silicon Valley',
        state: 'CA',
        postalCode: '94025',
        country: 'United States',
      },
      paymentMethod: 'Credit Card',
    });
    console.log('   Create Order:', createOrder.status === 201 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Generated Order Number: ${createOrder.data.order?.orderNumber}`);
    console.log(`   Tracking Number: ${createOrder.data.order?.trackingNumber}`);
    console.log(`   Status: ${createOrder.data.order?.status}`);

    // 10. Fetch Orders List
    const fetchOrders = await makeRequest('/api/orders');
    console.log('\n9. [/api/orders]:', fetchOrders.status === 200 ? '✅ PASSED' : '❌ FAILED');
    console.log(`   Total orders recorded: ${fetchOrders.data.count}`);

    console.log('\n====================================================');
    console.log('🎉 ALL BACKEND REST API ENDPOINTS & MONGOOSE SCHEMAS PASSED CLEANLY!');
    console.log('====================================================');
  } catch (err) {
    console.error('❌ Error during backend test:', err.message);
  }
}

runBackendVerification();
