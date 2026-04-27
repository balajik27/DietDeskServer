const AdminSchema = require('./admin/adminSchema'); // must export a Schema

const { DiseaseCategorySchema, DiseaseSpecificationSchema } = require('./disease/disease.category.schema');
const LinkSchema = require('./generateLink/generateLink.schema');

const AddonSchema = require('./menu/addons.schema');
const DailyFoodSchema = require('./menu/dailyFoods.schema');
const { MenuBuilderSchema, DynamicMenuBuilderSchema } = require('./menu/dynamicMenuBuilder.schema');
const FoodSchema = require('./menu/foods.schema');

const PatientSchema = require('./patient/patient.schema');
const PatientFoodSchema = require('./patientFood/patientFood.schema');
const RoomSchema = require('./room/room.schema');

module.exports = {
  Admin: AdminSchema,

  DiseaseCategory: DiseaseCategorySchema,
  DiseaseSpecification: DiseaseSpecificationSchema,

  Link: LinkSchema,

  Addon: AddonSchema,
  DailyFood: DailyFoodSchema,
  DynamicMenuBuilder: DynamicMenuBuilderSchema,
  MenuBuilder: MenuBuilderSchema,
  Food: FoodSchema,

  Patient: PatientSchema,
  PatientFood: PatientFoodSchema,
  Room: RoomSchema,
};
