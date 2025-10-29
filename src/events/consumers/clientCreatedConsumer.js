import { getChannel } from "../../config/rabbitmq.js";
import Shipment from "../../models/Shipment.js";
import {
  generateTrackingNumber,
  calculateEstimatedDelivery,
} from "../../utils/trackingGenerator.js";

export const startClientCreatedConsumer = async () => {
  const channel = getChannel();

  // Declarar la cola para el servicio de shipping
  const queue = "shipping.client.created";

  await channel.assertQueue(queue, {
    durable: true,
  });

  // Bind de la cola al exchange con el routing key
  await channel.bindQueue(queue, "eventia.events", "client.created");

  console.log(`Waiting for messages in queue: ${queue}`);

  // Consumir mensajes
  channel.consume(
    queue,
    async (msg) => {
      if (msg !== null) {
        try {
          const clientData = JSON.parse(msg.content.toString());
          console.log("Received client.created event:", clientData);

          // Verificar si ya existe un envío para este usuario
          const existingShipment = await Shipment.findOne({
            where: { userId: clientData.id },
          });

          if (existingShipment) {
            console.log(
              `Shipment already exists for user ${clientData.id} (Tracking: ${existingShipment.trackingNumber})`
            );
            channel.ack(msg);
            return;
          }

          // Generar número de tracking único
          const trackingNumber = generateTrackingNumber();
          const estimatedDelivery = calculateEstimatedDelivery();

          // Crear envío del paquete de bienvenida
          const shipment = await Shipment.create({
            userId: clientData.id,
            email: clientData.email,
            fullname: clientData.fullname,
            address: clientData.address,
            trackingNumber: trackingNumber,
            status: "pending",
            packageType: "Welcome Package",
            estimatedDelivery: estimatedDelivery,
            notes: `Welcome package for new client ${clientData.fullname}. Contains promotional materials and loyalty card.`,
          });

          console.log(
            `Welcome package shipment created for user ${clientData.id}:`
          );
          console.log(
            `  - Tracking Number: ${shipment.trackingNumber}`
          );
          console.log(`  - Status: ${shipment.status}`);
          console.log(
            `  - Estimated Delivery: ${shipment.estimatedDelivery.toDateString()}`
          );

          // Acknowledge del mensaje
          channel.ack(msg);
        } catch (error) {
          console.error("Error processing client.created event:", error);

          // Rechazar el mensaje y re-encolarlo si hubo un error
          channel.nack(msg, false, true);
        }
      }
    },
    {
      noAck: false, // Requerimos confirmación manual
    }
  );
};
