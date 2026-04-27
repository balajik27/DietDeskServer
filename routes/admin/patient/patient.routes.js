const express = require('express');
const { createPatient, fetchAllPatients, deletePatient, editPatient } = require('../../../controllers/admin/patient/patient');
const router = express.Router();

/**
 * @swagger
 * /admin/patient/create-patient:
 *   post:
 *     summary: Create a new patient
 *     tags:
 *       - Patients
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientName
 *               - diseaseCategoryId
 *               - diseaseSpecificationId
 *               - roomNo
 *             properties:
 *               patientName:
 *                 type: string
 *                 example: "Jane Smith"
 *               diseaseCategoryId:
 *                 type: string
 *                 example: "60f6e8f8b4d1a2c8e4f8a9b0"
 *               diseaseSpecificationId:
 *                 type: string
 *                 example: "60f6e901b4d1a2c8e4f8a9b1"
 *               roomNo:
 *                 type: string
 *                 example: "B-202"
 *     responses:
 *       201:
 *         description: Patient created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 patient:
 *                   type: object
 *                   properties:
 *                     patientId:
 *                       type: string
 *                       example: "60f6e9a2b4d1a2c8e4f8a9b2"
 *                     patientCode:
 *                       type: string
 *                       example: "PAT-654321"
 *                     patientName:
 *                       type: string
 *                     diseaseCategoryId:
 *                       type: string
 *                     diseaseSpecificationId:
 *                       type: string
 *                     roomNo:
 *                       type: string
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */


/**
 * @swagger
 * /admin/patient/fetch-all-patients:
 *   get:
 *     summary: Fetch all patients
 *     tags:
 *       - Patients
 *     responses:
 *       200:
 *         description: A list of all patients
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 patients:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       patientId:
 *                         type: string
 *                         example: "60f6e9a2b4d1a2c8e4f8a9b2"
 *                       patientCode:
 *                         type: string
 *                         example: "PAT-123456"
 *                       patientName:
 *                         type: string
 *                         example: "John Doe"
 *                       diseaseCategory:
 *                         type: object
 *                         properties:
 *                           diseaseCategoryId:
 *                             type: string
 *                           diseaseCategoryName:
 *                             type: string
 *                       diseaseSpecification:
 *                         type: object
 *                         properties:
 *                           diseaseSpecificationId:
 *                             type: string
 *                           diseaseSpecificationName:
 *                             type: string
 *                       roomNo:
 *                         type: string
 *                         example: "A-101"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */



router.get('/fetch-all-patients', fetchAllPatients);
router.post('/create-patient', createPatient);
router.put('/edit-patient/:id', editPatient);
router.delete('/delete-patient/:patientId', deletePatient);




module.exports = router;

// router.delete('/delete-addon/:addonId', deleteAddon);