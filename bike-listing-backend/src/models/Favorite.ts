import { Schema, model } from 'mongoose';

const favoriteSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  bikeId: {
    type: Schema.Types.ObjectId,
    ref: 'Bike',
    required: true,
  },
}, {
  timestamps: true,
});

const Favorite = model('Favorite', favoriteSchema);

export default Favorite;