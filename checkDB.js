import mongoose from "mongoose";
import 'dotenv/config';

import foodModel from "./backend/models/foodModel.js";

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://dulanjalisenarathna93:E2JUb0zfaT2FVp8D@cluster0.exkxkun.mongodb.net/reactjs-food-delivery-app");
        const foods = await foodModel.find({});
        console.log("Number of foods in DB:", foods.length);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
checkDB();
