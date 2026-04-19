import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},

		description: {
			type: String,
			required: true,
			trim: true,
		},

		date: {
			type: Date,
			required: true,
		},

		venue: {
			type: String,
			required: true,
			trim: true,
		},

		totalTickets: {
			type: Number,
			required: true,
			min: 1,
		},

		availableTickets: {
			type: Number,
			required: true,
			min: 0,
		},

		organizerId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
