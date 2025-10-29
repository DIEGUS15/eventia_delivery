import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

const Shipment = sequelize.define(
  "Shipment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "user_id",
      comment: "Reference to user ID from client service (not a FK by design)",
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      comment: "Denormalized from client service for autonomy",
    },
    fullname: {
      type: DataTypes.STRING(255),
      allowNull: false,
      comment: "Denormalized from client service for autonomy",
    },
    address: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    trackingNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      field: "tracking_number",
    },
    status: {
      type: DataTypes.ENUM(
        "pending",
        "processing",
        "shipped",
        "in_transit",
        "delivered",
        "cancelled"
      ),
      allowNull: false,
      defaultValue: "pending",
    },
    packageType: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "Welcome Package",
      field: "package_type",
    },
    estimatedDelivery: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "estimated_delivery",
    },
    deliveredAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "delivered_at",
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "shipments",
    timestamps: true,
    underscored: true,
  }
);

export default Shipment;
