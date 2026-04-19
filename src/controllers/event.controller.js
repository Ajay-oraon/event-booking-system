import Booking from "../models/booking.model.js";
import Event from "../models/event.model.js";

export const createEvent = async (req, res) => {
	try {
		const { title, description, date, venue, totalTickets } = req.body;

		const event = await Event.create({
			title,
			description,
			date,
			venue,
			totalTickets,
			availableTickets: totalTickets,
			organizerId: req.user._id,
		});

		res.status(201).json({
			success: true,
			message: "Event created successfully",
			data: event,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const getAllEvents = async (req, res) => {
	try {
		const events = await Event.find().populate("organizerId", "name email");

		res.status(200).json({
			success: true,
			count: events.length,
			data: events,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const updateEvent = async (req, res) => {
	try {
		const event = await Event.findById(req.params.id);

		if (!event) {
			return res.status(404).json({
				success: false,
				message: "Event not found",
			});
		}

		if (event.organizerId.toString() !== req.user._id.toString()) {
			return res.status(403).json({
				success: false,
				message: "You can only update your own events",
			});
		}

		const updatedEvent = await Event.findByIdAndUpdate(
			req.params.id,
			req.body,
			{
				new: true,
				runValidators: true,
			},
		);

		// Background Task 2
		setTimeout(async () => {
			const bookings = await Booking.find({
				eventId: updatedEvent._id,
			}).populate("customerId", "name email");

			bookings.forEach((booking) => {
				console.log(
					`Notification sent to ${booking.customerId.email} for updated event: ${updatedEvent.title}`,
				);
			});
		}, 0);

		res.status(200).json({
			success: true,
			message: "Event updated successfully",
			data: updatedEvent,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const deleteEvent = async (req, res) => {
	try {
		const event = await Event.findById(req.params.id);

		if (!event) {
			return res.status(404).json({
				success: false,
				message: "Event not found",
			});
		}

		if (event.organizerId.toString() !== req.user._id.toString()) {
			return res.status(403).json({
				success: false,
				message: "You can only delete your own events",
			});
		}

		await event.deleteOne();

		res.status(200).json({
			success: true,
			message: "Event deleted successfully",
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
