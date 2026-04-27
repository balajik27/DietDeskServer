const { Schema } = require('mongoose');

const DailyFoodSchema = new Schema({
  day: {
    type: String,
    required: true,
    enum: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  },
  morning:   { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  afternoon: { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  evening:   { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] },
  night:     { type: [{ type: Schema.Types.ObjectId, ref: 'Food' }], default: [] }
});

module.exports = DailyFoodSchema;
