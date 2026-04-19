import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
	{
		customerId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},

		eventId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Event",
			required: true,
		},

		ticketsBooked: {
			type: Number,
			required: true,
			min: 1,
		},

		status: {
			type: String,
			enum: ["confirmed"],
			default: "confirmed",
		},
	},
	{
		timestamps: true,
	},
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
