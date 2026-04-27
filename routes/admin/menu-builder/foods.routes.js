const express = require('express');
const { fetchFoods , createOrEditFood , deleteFood} = require('../../../controllers/admin/menu/foods');
const router = express.Router();


/**
 * @swagger
 * /admin/menu-builder/fetch-foods:
 *   get:
 *     summary: Get all food items
 *     tags:
 *       - Foods
 *     responses:
 *       200:
 *         description: A list of food items
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 foods:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       foodName:
 *                         type: string
 *                       price:
 *                         type: number
 */

/**
 * @swagger
 * /admin/menu-builder/create-edit-food/{editId}:
 *   post:
 *     summary: Create or edit a food item
 *     tags:
 *       - Foods
 *     parameters:
 *       - in: path
 *         name: editId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the food to edit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               foodName:
 *                 type: string
 *               price:
 *                 type: number
 *               nutritionalInfo:
 *                 type: string
 *               foodType:
 *                 type: string
 *               foodState:
 *                 type: string
 *               nutrients:
 *                 type: string
 *               addons:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Successfully created or edited food item
 */

/**
 * @swagger
 * /admin/menu-builder/delete-food/{addonId}:
 *   delete:
 *     summary: Delete a food item
 *     tags:
 *       - Foods
 *     parameters:
 *       - in: path
 *         name: addonId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the food to delete
 *     responses:
 *       200:
 *         description: Successfully deleted food item
 */


router.get('/fetch-foods', fetchFoods);


router.post('/create-edit-food/:editId' , createOrEditFood)


router.delete('/delete-food/:foodId', deleteFood);

module.exports = router;
