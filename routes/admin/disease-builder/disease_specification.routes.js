const express = require('express');
const { fetchAllDiseaseSpecifications, createDiseaseSpecification ,deleteDiseaseSpecification } = require('../../../controllers/admin/disease');
const router = express.Router();


/**
 * @swagger
 * /admin/menu-builder/fetch-all-disease-specifications/{categoryId}:
 *   get:
 *     summary: Get all disease categories
 *     responses:
 *       200:
 *         description: A list of disease categories
 */

/**
 * @swagger
 * /admin/menu-builder/create-disease-specification/{categoryId}/{editId}:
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
 * /admin/menu-builder/delete-disease-specification/{diseaseSpecificationId}:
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
router.post('/create-disease-specification/:editId', createDiseaseSpecification);

router.get('/fetch-all-disease-specifications/:diseaseCategoryId', fetchAllDiseaseSpecifications);


router.delete('/delete-disease-specification/:diseaseSpecificationId', deleteDiseaseSpecification);

module.exports = router;
