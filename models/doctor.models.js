import mongoose from "mongoose"


const doctorSchema= mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    qualifications: {
      type: String,
      required: true,
    },
    experienceInYears: {
      type: Number,
      default: 0
    },
    gender: {
      type: String,
      enum: ["M", "F", "O"]
    },
    worksInHospitals: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital"
    }]
  },
  {timestamp: true}
);


export const Doctor=mongoose.model("Doctor", doctorSchema)