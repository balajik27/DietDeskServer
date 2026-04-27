const express = require('express');
const {
    fetchFilteredFoods
} = require('../../../controllers/admin/menu/foodMenuBuilder');
const { fetchAllDynamicMenuBuilder, createMenuForDisease, fetchDynamicMenuBuilder, fetchMenusFromMenuBuilder, deleteDynamicMenuById, toggleLiveMenuBuilder,
 } = require('../../../controllers/admin/menu/dynamicMenuBuilder');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: FoodFiter
 *   description: Food Filter
 */

/**

 * @swagger

 * /admin/menu-builder/fetch-filtered-foods:
 *   get:
 *     summary: Fetch foods filtered by type, state, or nutrients
 *     tags: [DailyFood]
 *     parameters:
 *       - in: query
 *         name: FoodTypes
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *           example: [Veg, Non veg]
 *         description: Filter by food types (Veg, Non veg, Vegan)
 *       - in: query
 *         name: FoodStates
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *           example: [Solid, Liquid]
 *         description: Filter by food states (Solid, Semi Solid, Liquid)
 *       - in: query
 *         name: FoodNutrients
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *           example: [Protein, Carb]
 *         description: Filter by nutrient labels
 *     responses:
 *       200:
 *         description: Filtered list of foods
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 foods:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "665f0c11d5e8a1a97f9a128a"
 *                       foodName:
 *                         type: string
 *                         example: "Paneer Butter Masala"
 *                       price:
 *                         type: string
 *                         example: "120"
 *                       addons:
 *                         type: array
 *                         items:
 *                           type: string
 *                         example: ["665f0d65d5e8a1a97f9a1290"]
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /admin/menu-builder/create-or-append-menu-builder/{menuBuilderId}:
 *   post:
 *     summary: Create a new menu builder or append to an existing one based on disease info and session
 *     tags: [DailyFood]
 *     parameters:
 *       - in: path
 *         name: menuBuilderId
 *         required: false
 *         schema:
 *           type: string
 *         description: The ID of the existing menu builder to append to. If not provided, a new one will be created.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - menuBuilderName
 *               - diseaseCategoryId
 *               - diseaseSpecificationId
 *               - session
 *               - foodIds
 *             properties:
 *               menuBuilderName:
 *                 type: string
 *                 example: "Diabetic Plan - Week 1"
 *               diseaseCategoryId:
 *                 type: string
 *                 example: "665f0c11d5e8a1a97f9a1200"
 *               diseaseSpecificationId:
 *                 type: string
 *                 example: "665f0c11d5e8a1a97f9a1201"
 *               session:
 *                 type: string
 *                 enum: [morning, afternoon, evening, night]
 *                 example: "morning"
 *               foodIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["665f0c11d5e8a1a97f9a128a", "665f0d65d5e8a1a97f9a1290"]
 *     responses:
 *       200:
 *         description: Menu created or updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Successfully created!"
 *       404:
 *         description: Menu builder not found when appending
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "DynamicMenuBuilder not found for update."
 *       409:
 *         description: Duplicate menu builder name when creating
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "menuBuilderName already exists."
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Server error: [error message here]"
 */

/**
 * @swagger
 * /admin/menu-builder/fetch-menu-builder/{menuBuilderId}:
 *   get:
 *     summary: Fetch a Dynamic Menu Builder by ID
 *     description: Retrieve a specific DynamicMenuBuilder document using its MongoDB ObjectId.
 *     tags:
 *       - DynamicMenuBuilder
 *     parameters:
 *       - in: path
 *         name: menuBuilderId
 *         required: true
 *         description: MongoDB ObjectId of the DynamicMenuBuilder to retrieve
 *         schema:
 *           type: string
 *           example: 665f0c11d5e8a1a97f9a128a
 *     responses:
 *       200:
 *         description: Successfully retrieved the DynamicMenuBuilder
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 dynamicMenuBuilder:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 665f0c11d5e8a1a97f9a128a
 *                     menuBuilderId:
 *                       type: string
 *                     diseaseCategoryId:
 *                       type: string
 *                     diseaseSpecificationId:
 *                       type: string
 *                     morning:
 *                       type: array
 *                       items:
 *                         type: string
 *                     afternoon:
 *                       type: array
 *                       items:
 *                         type: string
 *                     evening:
 *                       type: array
 *                       items:
 *                         type: string
 *                     night:
 *                       type: array
 *                       items:
 *                         type: string
 *       400:
 *         description: Invalid menuBuilderId format
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid menuBuilderId format.
 *       404:
 *         description: MenuBuilder not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: MenuBuilder not found.
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error: Something went wrong
 */



/**
 * @swagger
 * /admin/menu-builder/delete-menu/{id}:
 *   delete:
 *     summary: Delete a dynamic menu by ID
 *     description: Deletes a dynamic menu builder entry from the database using its ID.
 *     tags:
 *       - MenuBuilder
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the dynamic menu to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Menu deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Menu deleted successfully
 *       404:
 *         description: Menu not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Menu not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error: something went wrong
 */


router.get('/fetch-filtered-foods', fetchFilteredFoods);
router.get('/fetch-menu-builder/:menuBuilderId', fetchDynamicMenuBuilder);
router.get('/fetch-all-menu-builder', fetchAllDynamicMenuBuilder);
router.get('/fetch-menus-from-builder/:menuBuilderId', fetchMenusFromMenuBuilder);
router.post('/create-or-append-menu-builder/:menuBuilderId', createMenuForDisease);

router.put('/toggle-live-menu-builder/:menuBuilderId' , toggleLiveMenuBuilder)


router.delete('/delete-menu/:id', deleteDynamicMenuById);




module.exports = router;
