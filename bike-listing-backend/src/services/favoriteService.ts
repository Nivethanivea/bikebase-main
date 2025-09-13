import Favorite from '../models/Favorite';
import User from '../models/User';
import Bike from '../models/Bike';

class FavoriteService {
    async addFavorite(userId: string, bikeId: string) {
        const favorite = await Favorite.create({ userId, bikeId });
        return favorite;
    }

    async removeFavorite(userId: string, bikeId: string) {
        await Favorite.deleteOne({ userId, bikeId });
    }

    async getFavorites(userId: string) {
        const favorites = await Favorite.find({ userId }).populate('bikeId');
        return favorites;
    }
}

export default new FavoriteService();