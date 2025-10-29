import Shipment from "../models/Shipment.js";

export const getShipmentByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const shipment = await Shipment.findOne({
      where: { userId },
    });

    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: "No shipment found for this user.",
      });
    }

    res.status(200).json({
      success: true,
      data: shipment,
    });
  } catch (error) {
    console.error("Error fetching shipment:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching shipment",
      error: error.message,
    });
  }
};

export const getShipmentByTracking = async (req, res) => {
  try {
    const { trackingNumber } = req.params;

    const shipment = await Shipment.findOne({
      where: { trackingNumber },
    });

    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: "Shipment not found with this tracking number.",
      });
    }

    res.status(200).json({
      success: true,
      data: shipment,
    });
  } catch (error) {
    console.error("Error fetching shipment by tracking:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching shipment",
      error: error.message,
    });
  }
};

export const getAllShipments = async (req, res) => {
  try {
    const shipments = await Shipment.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      data: shipments,
      count: shipments.length,
    });
  } catch (error) {
    console.error("Error fetching all shipments:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching shipments",
      error: error.message,
    });
  }
};

export const updateShipmentStatus = async (req, res) => {
  try {
    const { trackingNumber } = req.params;
    const { status, notes } = req.body;

    const validStatuses = [
      "pending",
      "processing",
      "shipped",
      "in_transit",
      "delivered",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Valid statuses: ${validStatuses.join(", ")}`,
      });
    }

    const shipment = await Shipment.findOne({
      where: { trackingNumber },
    });

    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: "Shipment not found.",
      });
    }

    // Actualizar status
    shipment.status = status;

    // Si se marca como delivered, registrar fecha
    if (status === "delivered") {
      shipment.deliveredAt = new Date();
    }

    // Agregar notas si se proporcionan
    if (notes) {
      shipment.notes = notes;
    }

    await shipment.save();

    res.status(200).json({
      success: true,
      message: "Shipment status updated successfully.",
      data: shipment,
    });
  } catch (error) {
    console.error("Error updating shipment status:", error);
    res.status(500).json({
      success: false,
      message: "Error updating shipment status",
      error: error.message,
    });
  }
};
