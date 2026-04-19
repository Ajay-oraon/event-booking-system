import express from "express";
import protect from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

import {
	bookTickets,
	getMyBookings,
} from "../controllers/booking.controller.js";

const router = express.Router();

router.post("/", protect, allowRoles("customer"), bookTickets);

router.get("/my", protect, allowRoles("customer"), getMyBookings);

export default router;
