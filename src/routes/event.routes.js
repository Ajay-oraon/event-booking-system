import express from "express";
import protect from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

import {
	createEvent,
	getAllEvents,
	updateEvent,
	deleteEvent,
} from "../controllers/event.controller.js";

const router = express.Router();

router.get("/", getAllEvents);

router.post("/", protect, allowRoles("organizer"), createEvent);

router.put("/:id", protect, allowRoles("organizer"), updateEvent);

router.delete("/:id", protect, allowRoles("organizer"), deleteEvent);

export default router;
