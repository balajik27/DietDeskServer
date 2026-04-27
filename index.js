// 🔐 Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const { initialize } = require('express-openapi');
const swaggerUi = require('swagger-ui-express');
// const swaggerSpec = require('./config/swagger'); // path to your swagger.js
const fs = require('fs');
const app = express();

const connectDB = require('./config/DB_Connection');
connectDB(); // Run the connection function


// 🌍 Enable CORS to allow frontend to communicate with the backend
app.use(cors({
  origin: process.env.FRONTEND_URL, // Your frontend's domain, e.g. http://localhost:5173
  credentials: true,                // Allow sending cookies
}));


// 📦 Parse incoming request bodies
app.use(bodyParser.json({ limit: '50mb' }));             // For JSON payloads
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true })); // For form data


initialize({
  app,
  apiDoc: require('./api-docs/openapi.json'), // 👈 Your OpenAPI 3 spec file
  paths: './api-paths', // 👈 Directory where controllers are
});

// Swagger route
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve Swagger UI
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(require('./api-docs/openapi.json')));


// Load your openapi.json
const openApiDocumentation = JSON.parse(fs.readFileSync('./api-docs/openapi.json', 'utf8'));

// Serve Swagger UI at /api/document
app.use('/api/document', swaggerUi.serve, swaggerUi.setup(openApiDocumentation, {
  swaggerOptions: {
    defaultModelsExpandDepth: -1, // Hide schemas by default
  }
}));


// const swaggerSpec = require('./config/swagger');
// app.use('/api/document', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
//   swaggerOptions: {
//     defaultModelsExpandDepth: -1,
//   }
// }));

// app.get('/api-json', (req, res) => {
//   res.json(swaggerSpec);
// });


// Serve the raw JSON at /api-json
app.get('/api-json', (req, res) => {
  res.json(openApiDocumentation);
});


const routes = require('./routes/index');
app.use('/', routes);




const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


// ⏱️ Optional: Set server timeout (e.g., for long-running uploads or tasks)
server.setTimeout(600000); // 10 minutes in milliseconds






// -------------------------------
// 🔒 Custom authentication middleware (for protected routes)
// const authMiddleware = require('./Authentication/authMiddleware');


// const cookieParser = require('cookie-parser');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');

// // 🍪 Parse cookies
// app.use(cookieParser());

// // 🧠 Add security-related HTTP headers
// app.use(helmet());

// // 🛡️ Rate limiting (protects against brute-force and DDoS attacks)
// const apiLimiter = rateLimit({
//   windowMs: 5 * 60 * 1000, // 5 minutes
//   max: 100,                // max requests per window per IP
//   message: "Too many requests, please try again later.",
//   standardHeaders: true,
//   legacyHeaders: false,
// });

// // app.use(apiLimiter); // Uncomment to apply globally or use on specific routes
