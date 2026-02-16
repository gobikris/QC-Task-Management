const axios = require('axios');

// Simple test to verify the API is working
async function testApi() {
  try {
    // Test the root endpoint
    console.log('Testing root endpoint...');
    const rootResponse = await axios.get('http://localhost:3000/');
    console.log('Root endpoint response:', rootResponse.data);

    // Test the qc-task endpoint
    console.log('\nTesting QC task endpoint...');
    const taskResponse = await axios.get('http://localhost:3000/qc-task');
    console.log('QC task endpoint response:', taskResponse.data);
  } catch (error) {
    console.error('Error testing API:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testApi();