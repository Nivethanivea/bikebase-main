import Bike from "../models/Bike";
import Favorite from "../models/Favorite";
import User from "../models/User";

export default class BikeService {
    async createBike(bikeData: any) {
        const bike = new Bike(bikeData);
        return await bike.save();
    }

    async getAllBikes() {
        return await Bike.find();
    }

    async getBikeById(bikeId: string) {
        return await Bike.findById(bikeId);
    }

    async updateBike(bikeId: string, bikeData: any) {
        return await Bike.findByIdAndUpdate(bikeId, bikeData, { new: true });
    }

    async deleteBike(bikeId: string) {
        return await Bike.findByIdAndDelete(bikeId);
    }

    async getFavoritesForUser(userId: string) {
        const favorites = await Favorite.find({ user: userId }).populate('bike');
        return favorites.map((favorite: any) => favorite.bike);
    }

    async addBikeToFavorites(userId: string, bikeId: string) {
        const favorite = new Favorite({ user: userId, bike: bikeId });
        return await favorite.save();
    }

    async removeBikeFromFavorites(userId: string, bikeId: string) {
        return await Favorite.findOneAndDelete({ user: userId, bike: bikeId });
    }
}