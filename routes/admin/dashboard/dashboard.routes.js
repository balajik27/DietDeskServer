const express = require('express');
const { giveDataCount } = require('../../../controllers/admin/dashboard');
const router = express.Router();


/**
 * @swagger
 * /admin/dashboard/give-data-count:
 *   get:
 *     summary: Get data counts for dashboard
 *     description: Returns counts of disease categories, food items, and menu builders.
 *     tags:
 *       - Dashboard
 *     responses:
 *       200:
 *         description: Count data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 diseaseCount:
 *                   type: integer
 *                   example: 10
 *                 foodCount:
 *                   type: integer
 *                   example: 50
 *                 menuBuilderCount:
 *                   type: integer
 *                   example: 5
 *               required:
 *                 - diseaseCount
 *                 - foodCount
 *                 - menuBuilderCount
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Server error message
 *               required:
 *                 - success
 *                 - message
 */


router.get('/give-data-count', giveDataCount);


module.exports = router;
