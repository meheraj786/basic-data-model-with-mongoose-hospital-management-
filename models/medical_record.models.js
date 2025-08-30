import mongoose from "mongoose";

const medical_record = mongoose.Schema({}, {});

export const Medical_record = mongoose.model("Medical_record", medical_record);
