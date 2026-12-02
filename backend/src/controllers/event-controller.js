import mongoose from "mongoose";
import { Event } from "../models/event-model.js";
import { todayStart } from "../utils/date.js";

const KORUNAN_ALANLAR = ["_id", "createdAt", "updatedAt", "__v", "owner"];

function notFound(res) {
  return res.status(404).json({ error: { message: "Event not found" } });
}

function forbidden(res) {
  return res
    .status(403)
    .json({ error: { message: "You are not the owner of this event" } });
}

function isBadData(err) {
  return err.name === "ValidationError" || err.name === "CastError";
}

// ObjectId ile metni aynı türe çevirip karşılaştır
function isOwner(event, userId) {
  return event.owner.toString() === String(userId);
}

// GET /events (?search= ve ?category= isteğe bağlı)
export async function getEvents(req, res, next) {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) {
      const guvenli = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: guvenli, $options: "i" };
    }
    const list = await Event.find(filter).sort({ date: 1 });
    res.json(list);
  } catch (err) {
    next(err);
  }
}

// GET /events/upcoming
export async function getUpcomingEvents(req, res, next) {
  try {
    const list = await Event.find({ date: { $gte: todayStart() } }).sort({
      date: 1,
      time: 1,
    });
    res.json(list);
  } catch (err) {
    next(err);
  }
}

// GET /events/:id
export async function getEventById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);
    res.json(event);
  } catch (err) {
    next(err);
  }
}

// POST /events: owner token'dan gelir
export async function createEvent(req, res, next) {
  try {
    // önce body, sonra owner: body'deki sahte owner'ın üstüne yazılır
    const event = await Event.create({ ...(req.body ?? {}), owner: req.user.id });
    res.status(201).json(event);
  } catch (err) {
    if (isBadData(err)) {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// PATCH /events/:id: önce bul, sahibi mi bak, sonra değiştir
export async function updateEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const body = req.body ?? {};
    if (Object.keys(body).length === 0) {
      return res.status(400).json({ error: { message: "Body is empty" } });
    }

    const korunan = Object.keys(body).filter((k) =>
      KORUNAN_ALANLAR.includes(k),
    );
    if (korunan.length > 0) {
      return res
        .status(400)
        .json({ error: { message: `${korunan.join(", ")} cannot be changed` } });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);
    if (!isOwner(event, req.user.id)) return forbidden(res);

    event.set(body);
    await event.save(); // schema kuralları burada çalışır
    res.json(event);
  } catch (err) {
    if (isBadData(err)) {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

// DELETE /events/:id: önce bul, sahibi mi bak, sonra sil
export async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const event = await Event.findById(req.params.id);
    if (!event) return notFound(res);
    if (!isOwner(event, req.user.id)) return forbidden(res);

    await event.deleteOne();
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}