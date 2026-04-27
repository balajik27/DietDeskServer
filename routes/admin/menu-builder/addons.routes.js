const express = require('express');
const { createAddon, fetchAllAddons, deleteAddon } = require('../../../controllers/admin/menu/addons');
const router = express.Router();


/**
 * @swagger
 * /admin/menu-builder/fetch-all-addons:
 *   get:
 *     summary: Get all addons
 *     responses:
 *       200:
 *         description: A list of addons
 */

/**
 * @swagger
 * /admin/menu-builder/create-addon/{editId}:
 *   post:
 *     summary: Create or edit a addon
 *     parameters:
 *       - in: path
 *         name: editId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the addon to edit
 *     responses:
 *       200:
 *         description: Successfully created/edited addon
 */


/**
 * @swagger
 * /admin/menu-builder/delete-addon/{addonId}:
 *   delete:
 *     summary: Delete a addon
 *     parameters:
 *       - in: path
 *         name: diseaseCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the addin
 *     responses:
 *       200:
 *         description: Successfully deleted addon
 */

router.post('/create-addon/:editId' ,createAddon)


router.get('/fetch-all-addons', fetchAllAddons);


router.delete('/delete-addon/:addonId', deleteAddon);

module.exports = router;
