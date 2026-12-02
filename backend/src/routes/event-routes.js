import { Router } from "express";
import {
  createEvent,
  deleteEvent,
  getEventById,
  getEvents,
  getUpcomingEvents,
  updateEvent,
} from "../controllers/event-controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// okuma: herkese açık
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents); // /:id'den önce
router.get("/:id", getEventById);

// yazma: token ister
router.post("/", requireAuth, createEvent);
router.patch("/:id", requireAuth, updateEvent);
router.delete("/:id", requireAuth, deleteEvent);

export default router;