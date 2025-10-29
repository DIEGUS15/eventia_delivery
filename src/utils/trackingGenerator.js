/**
 * Genera un número de tracking único para envíos
 * Formato: EV-YYYYMMDD-RANDOM6
 * Ejemplo: EV-20251028-A3F9K2
 */
export const generateTrackingNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  // Generar código aleatorio de 6 caracteres alfanuméricos
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let randomCode = "";
  for (let i = 0; i < 6; i++) {
    randomCode += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return `EV-${year}${month}${day}-${randomCode}`;
};

/**
 * Calcula fecha estimada de entrega (7 días desde hoy)
 */
export const calculateEstimatedDelivery = () => {
  const date = new Date();
  date.setDate(date.getDate() + 7); // 7 días de envío
  return date;
};
