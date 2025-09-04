import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  explanation: String,
  sideseas: String,
  region: String,
});

// 🔹 'destinations' collection-г баталгаажуулж зааж өгсөн
export default mongoose.models.Destination ||
  mongoose.model('Destination', destinationSchema, 'destinations');
