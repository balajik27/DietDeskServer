const slugify = require('slugify');
const Tenant = require('../models/global/tenant/tenantSchema');

const generateUniqueSlug = async (baseName) => {
  const baseSlug = slugify(baseName, { lower: true, strict: true })
  let slug = baseSlug || 'org';
  let counter = 1;

  while (await Tenant.exists({ tenantSlug: slug })) {
    slug = `${baseSlug}-${counter++}`;
  }

  return slug;
};

const MAX_DB_NAME_BYTES = 38;
const PREFIX = 'db_'; // you switched to db_ — fine

// ASCII-safe truncation by bytes (still correct if you later allow non-ASCII)
function truncateToBytes(str, maxBytes) {
  const buf = Buffer.from(str, 'utf8');
  if (buf.length <= maxBytes) return str;
  // we only use [a-z0-9-], so slicing by length is safe (1 byte per char)
  return buf.toString('utf8', 0, maxBytes);
}

function normalizeSlug(s) {
  const base = (s || '').toString().toLowerCase();
  const strict = slugify(base, { lower: true, strict: true }) || 'org';
  return strict.replace(/-+/g, '-').replace(/^-|-$/g, '') || 'org';
}

function buildDbName(tenantSlug, idPart) {
  const id = (idPart || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  // bytes reserved by "db_" + "_" + id → think of "db__<id>"
  const reserved = Buffer.byteLength(`db__${id}`, 'utf8');
  const maxSlugBytes = Math.max(0, MAX_DB_NAME_BYTES - reserved);

  let slug = normalizeSlug(tenantSlug);
  slug = truncateToBytes(slug, maxSlugBytes);
  if (!slug) slug = 'org';

  const dbName = `${PREFIX}${slug}_${id}`;
  // final guard (paranoid)
  if (Buffer.byteLength(dbName, 'utf8') > MAX_DB_NAME_BYTES) {
    throw new Error(`Internal: dbName still too long (${dbName.length} chars).`);
  }
  return dbName;
}



module.exports = {
  generateUniqueSlug,
  buildDbName,
  normalizeSlug
};
