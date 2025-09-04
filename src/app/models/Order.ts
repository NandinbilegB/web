// models/Order.ts
import mongoose, { Schema, models, model } from "mongoose";

const OrderSchema = new Schema(
  {
    trip: { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    company: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    phone: { type: String, required: true },
    additionalInfo: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "approved", "denied", "canceled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default models.Order || model("Order", OrderSchema);
