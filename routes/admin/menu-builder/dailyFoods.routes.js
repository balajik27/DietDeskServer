const express = require('express');
const {
  fetchDaySession,
  addDailyFood,
  deleteDailyFood
} = require('../../../controllers/admin/menu/dailyFoods');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: DailyFood
 *   description: Daily‐food sessions management
 */

/**
 * @swagger
 * /admin/menu/daily-food/fetch-day-session/{day}:
 *   get:
 *     summary: Fetch the daily‐food sessions for a given day
 *     tags: [DailyFood]
 *     parameters:
 *       - in: path
 *         name: day
 *         required: true
 *         schema:
 *           type: string
 *           enum:
 *             - Monday
 *             - Tuesday
 *             - Wednesday
 *             - Thursday
 *             - Friday
 *             - Saturday
 *             - Sunday
 *         description: Day of week to fetch
 *     responses:
 *       200:
 *         description: Daily‐food sessions for that day
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sessions:
 *                   type: object
 *                   properties:
 *                     day:
 *                       type: string
 *                       enum:
 *                         - Monday
 *                         - Tuesday
 *                         - Wednesday
 *                         - Thursday
 *                         - Friday
 *                         - Saturday
 *                         - Sunday
 *                     morning:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Food'
 *                     afternoon:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Food'
 *                     evening:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Food'
 *                     night:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Food'
 *                   required:
 *                     - day
 *                     - morning
 *                     - afternoon
 *                     - evening
 *                     - night
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /admin/menu/daily-food/add-daily-food:
 *   post:
 *     summary: Add a food item to a session on a given day
 *     tags: [DailyFood]
 *     requestBody:
 *       description: Day, session name, and foodId to add
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - day
 *               - session
 *               - foodId
 *             properties:
 *               day:
 *                 type: string
 *                 enum:
 *                   - Monday
 *                   - Tuesday
 *                   - Wednesday
 *                   - Thursday
 *                   - Friday
 *                   - Saturday
 *                   - Sunday
 *               session:
 *                 type: string
 *                 enum:
 *                   - morning
 *                   - afternoon
 *                   - evening
 *                   - night
 *               foodId:
 *                 type: string
 *                 description: ObjectId of the Food to add
 *     responses:
 *       200:
 *         description: Successfully stored
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid session name or missing fields
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /admin/menu/daily-food/delete-daily-food:
 *   delete:
 *     summary: Remove a food item from a session
 *     tags: [DailyFood]
 *     requestBody:
 *       description: dayId, session name, and foodId to remove
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - dayId
 *               - session
 *               - foodId
 *             properties:
 *               dayId:
 *                 type: string
 *                 description: ObjectId of the DailyFood document
 *               session:
 *                 type: string
 *                 enum:
 *                   - morning
 *                   - afternoon
 *                   - evening
 *                   - night
 *               foodId:
 *                 type: string
 *                 description: ObjectId of the Food to remove
 *     responses:
 *       200:
 *         description: Food removed from session
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid session name or missing fields
 *       500:
 *         description: Server error
 */


router.get('/fetch-day-session/:day', fetchDaySession);

router.post('/add-daily-food', addDailyFood);

router.delete('/delete-daily-food', deleteDailyFood);


module.exports = router;
