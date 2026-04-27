// swagger.js
require('dotenv').config();
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0', // OpenAPI version
    info: {
      title: 'Your Project API',
      version: '1.0.0',
      description: 'API documentation for your project',
    },
    servers: [
      {
        url: 'http://localhost:' + process.env.PORT, // Your backend server URL
      },
    ],
  },
  // apis: ['./api-paths/**/*.js'], // <-- Use this to cover all route/controller files
  apis: ['./routes/**/*.js'], // <-- Path where your route files are
//   apis: ['./routes/admin/disease/*.js'], // <-- Path where your route files are
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
