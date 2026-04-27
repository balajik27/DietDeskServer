const express = require('express');
const { createDiseaseCategory, fetchAllDiseaseCategories, deleteDiseaseCategory } = require('../../../controllers/admin/disease');
const router = express.Router();


/**
 * @swagger
 * /admin/menu-builder/fetch-all-disease-categories:
 *   get:
 *     summary: Get all disease categories
 *     responses:
 *       200:
 *         description: A list of disease categories
 */

/**
 * @swagger
 * /admin/menu-builder/create-disease-category/{editId}:
 *   post:
 *     summary: Create or edit a disease category
 *     parameters:
 *       - in: path
 *         name: editId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the disease category to edit
 *     responses:
 *       200:
 *         description: Successfully created/edited disease category
 */


/**
 * @swagger
 * /admin/menu-builder/delete-disease-category/{diseaseCategoryId}:
 *   delete:
 *     summary: Delete a disease category
 *     parameters:
 *       - in: path
 *         name: diseaseCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the disease category to delete
 *     responses:
 *       200:
 *         description: Successfully deleted disease category
 */

router.post('/create-disease-category/:editId', createDiseaseCategory);


router.get('/fetch-all-disease-categories', fetchAllDiseaseCategories);


router.delete('/delete-disease-category/:diseaseCategoryId', deleteDiseaseCategory);

module.exports = router;
