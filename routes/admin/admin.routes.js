const express = require('express');
const router = express.Router();

// Disease - Module
const diseaseBuilderCategoryRoutes = require('./disease-builder/disease_category.routes');
const diseaseBuilderSpecificationRoutes = require('./disease-builder/disease_specification.routes');

// Menu - Module
const menuBuilderAddonRoutes = require('./menu-builder/addons.routes');
const menuBuilderFoodsRoutes = require('./menu-builder/foods.routes');
const menuBuilderDailyFoodsRoutes = require('./menu-builder/dailyFoods.routes');
const foodMenuBuilder = require('./menu-builder/foodMenuBuilder.routes')
const dashboardRoutes = require('./dashboard/dashboard.routes')

const patientRoutes = require('./patient/patient.routes')
const patientFoodRoutes = require('./patientFood/patientFood.routes')
const roomRoutes = require('./room/room.routes')
const linkRoutes = require('./link/generateLink.routes')

// Router use
router.use('/dashboard', dashboardRoutes);

router.use('/disease-builder', [diseaseBuilderCategoryRoutes, diseaseBuilderSpecificationRoutes]);

router.use('/menu-builder', [menuBuilderAddonRoutes, menuBuilderFoodsRoutes, menuBuilderDailyFoodsRoutes, foodMenuBuilder]);

router.use('/patient', patientRoutes);

router.use('/patient-food', patientFoodRoutes);

router.use('/room', roomRoutes);

router.use('/link', linkRoutes);

module.exports = router;
