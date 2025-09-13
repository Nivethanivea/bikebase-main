import { Schema, model } from 'mongoose';

const bikeSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ['New', 'Second Hand'],
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  reviews: {
    type: Number,
    default: 0,
  },
  features: {
    type: [String],
    default: [],
  },
  specs: {
    engine: {
      type: String,
      required: true,
    },
    mileage: {
      type: String,
      required: true,
    },
    power: {
      type: String,
      required: true,
    },
  },
  availability: {
    type: String,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
});

const Bike = model('Bike', bikeSchema);

export default Bike;