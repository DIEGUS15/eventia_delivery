import express from "express";
import {
  getShipmentByUser,
  getShipmentByTracking,
  getAllShipments,
  updateShipmentStatus,
} from "../controllers/shipmentController.js";

const router = express.Router();

// Obtener todos los envíos
router.get("/", getAllShipments);

// Obtener envío por userId
router.get("/user/:userId", getShipmentByUser);

// Obtener envío por tracking number
router.get("/tracking/:trackingNumber", getShipmentByTracking);

// Actualizar status de envío
router.patch("/tracking/:trackingNumber/status", updateShipmentStatus);

export default router;
