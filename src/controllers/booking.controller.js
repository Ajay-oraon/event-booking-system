import Booking from "../models/booking.model.js";
import Event from "../models/event.model.js";

export const bookTickets = async (req, res) => {
	try {
		const { eventId, ticketsBooked } = req.body;

		if (!eventId || !ticketsBooked) {
			return res.status(400).json({
				success: false,
				message: "eventId and ticketsBooked are required",
			});
		}

		const event = await Event.findById(eventId);

		if (!event) {
			return res.status(404).json({
				success: false,
				message: "Event not found",
			});
		}

		if (event.availableTickets < ticketsBooked) {
			return res.status(400).json({
				success: false,
				message: "Not enough tickets available",
			});
		}

		event.availableTickets -= ticketsBooked;
		await event.save();

		const booking = await Booking.create({
			customerId: req.user._id,
			eventId,
			ticketsBooked,
			status: "confirmed",
		});

		// Background Task 1
		setTimeout(() => {
			console.log(
				`Booking confirmation email sent to customer for booking ID: ${booking._id}`,
			);
		}, 0);

		res.status(201).json({
			success: true,
			message: "Tickets booked successfully",
			data: booking,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const getMyBookings = async (req, res) => {
	try {
		const bookings = await Booking.find({
			customerId: req.user._id,
		})
			.populate("eventId", "title date venue")
			.populate("customerId", "name email");

		res.status(200).json({
			success: true,
			count: bookings.length,
			data: bookings,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
