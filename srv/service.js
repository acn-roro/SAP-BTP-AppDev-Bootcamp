
// srv/service.js
const cds = require('@sap/cds');
const { InsertNumber } = require('../srv/setter/index');
const { FetchResult } = require('../srv/getter/index');
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = async (srv) => {

  // Validate age before CREATE
  srv.before('CREATE', 'Students', (req) => {
    if (req.data.age < 0) {
      req.reject(400, 'Age must be a positive number');
    }
  });

  // Validate age before UPDATE (only if provided)
  srv.before('UPDATE', 'Students', (req) => {
    if ('age' in req.data && req.data.age < 0) {
      req.reject(400, 'Age must be a positive number');
    }
  });

  // Optional log before DELETE
  srv.before('DELETE', 'Students', (req) => {
    console.log(`Deleting student with ID: ${req.data.ID}`);
  });

  // Action to call Northwind via Destination
  srv.on('northwind', async (req) => {
    try {
      const response = await executeHttpRequest(
        { destinationName: 'northwind' },  // ensure this destination exists
        {
          method: 'GET',
          url: 'v3/Northwind/Northwind.svc/Products?$format=json',
          headers: { 'Content-Type': 'application/json' }
        }
      );

      // SDK returns { data, headers, status } — we usually want response.data
      return response.data;
    } catch (error) {
      // Return a readable error
      return { MESSAGE: error.message || String(error) };
    }
  });

  // Example action that uses your custom function
  srv.on('insertNumber', async (req) => {
    const { first, second } = req.data;
       const result = await InsertNumber(first, second); // expects a string
    return result;
  });


  srv.on('getDivisionResult', async () => {
    const result = await FetchResult();
    return result;
  });

}