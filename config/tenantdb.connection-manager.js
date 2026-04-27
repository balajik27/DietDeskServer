// connection-manager.js
const mongoose = require('mongoose');
// const Admin = require('../models/admin/adminSchema');
const schemas = require('../models'); // <- the index.js above

// Use a Map; store Promises to avoid races
const connectionCache = new Map();

/**
 * Get or create a tenant connection (de-duplicated, race-safe).
 * @param {string} dbName
 * @returns {Promise<mongoose.Connection>}
 */
function getTenantConnection(dbName) {
  if (!dbName) throw new Error('Database name is required for tenant connection');

  // If we already have a connection or an in-flight promise, return it
  const cached = connectionCache.get(dbName);
  // console.log("cached = " , cached)
  if (cached) return cached;

  const uri = process.env.MONGO_CUSTOM_URI.replace('<DB_NAME>', dbName);

  // Create and cache the in-flight promise immediately to prevent races
  const connecting = (async () => {
    // No deprecated options
    const conn = mongoose.createConnection(uri);

    // Wait until it's actually open (fast if already connected)
    if (conn.readyState !== 1) {
      await new Promise((resolve, reject) => {
        conn.once('open', resolve);
        conn.once('error', reject);
      });
    }

    
    for (const [name, schema] of Object.entries(schemas)) {
      // basic guard to ensure it's a Schema
      if (!schema || typeof schema !== 'object' || typeof schema.obj !== 'object' || typeof schema.add !== 'function') {
        throw new Error(`Model registry error: "${name}" does not export a Mongoose Schema`);
      }
      if (!conn.models[name]) {
        conn.model(name, schema); // add 3rd arg for explicit collection name if needed
      }
    }
    


    return conn;
  })()
    .catch(err => {
      // On failure, remove the bad promise so future calls can retry
      connectionCache.delete(dbName);
      throw err;
    });

  connectionCache.set(dbName, connecting);
  console.log("connecting = " , connecting)
  return connecting;
}

module.exports = { getTenantConnection };

// Register models once per-connection
    // if (!conn.models.Admin) {
    //   conn.model('Admin', Admin);
    //   conn.model('DiseaseCategory', Admin);
    //   conn.model('DiseaseSpecification', Admin);
    //   conn.model('Link', Admin);
    //   conn.model('Addons', Admin);
    //   conn.model('DailyFood', Admin);
    //   conn.model('DynamicMenuBuilder', Admin);
    //   conn.model('MenuBuilder', Admin);
    //   conn.model('Foods', Admin);
    //   conn.model('Patient', Admin);
    //   conn.model('PatientFood', Admin);
    //   conn.model('Room', Admin);
    // }

