import mongoose, { Schema } from "mongoose";

const registerSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    dateOfDeath: { type: Date },
    placeOfDeath: { type: String },
    causeOfDeath: { type: String },
    gender: { type: String, required: true },
    nationality: { type: String, required: true },
    idNumber: { type: String, required: true, trim: true },
    address: { type: String, required: true },
    nextOfKinName: { type: String, required: true, trim: true },
    nextOfKinPhone: { type: String, required: true, trim: true },
    nextOfKinRelationship: { type: String, required: true },
    registrationDate: { type: Date, required: true },
    registrationNumber: { type: String, required: true },
    status: { type: String, required: true },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    satker: {
      type: Schema.Types.ObjectId,
      ref: "Satker",
    },
  },
  {
    timestamps: true,
  }
);

const Register = mongoose.model("Register", registerSchema);

export default Register;
