// tenant-middleware.js
const { LRUCache } = require('lru-cache');
const Tenant = require('../models/global/tenant/tenantSchema');
const { getTenantConnection } = require('../config/tenantdb.connection-manager');

const tenantCache = new LRUCache({ max: 500, ttl: 1000 * 60 * 5 }); // use `ttl` with modern lru-cache

async function tenantMiddleware(req, res, next) {
  try {

    console.log("req.params.tenantSlug = " , req.params.tenantSlug)
    
    const slug = req.header('X-Tenant-Slug') || req.params.tenantSlug;
    if (!slug) return res.status(400).json({ error: 'Missing tenant identifier' });

    let tenant = tenantCache.get(slug);
    if (!tenant) {
      tenant = await Tenant.findOne({ tenantSlug: slug }).lean();
      if (!tenant) return res.status(404).json({ error: 'Tenant not found' });
      tenantCache.set(slug, tenant);
    }

    console.log("tenant = " , tenant)
    
    req.tenant = tenant;

    // getTenantConnection returns a promise that resolves to a connected conn
    const conn = await getTenantConnection(tenant.dbName);
    req.db = conn;
    req.models = conn.models || {};

    console.log("req.tenant = " , req.tenant)
    
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = tenantMiddleware;