import { Message } from "../models/message.ts";
import { Connection } from "../ws/connection.ts";
import { handleRegistration } from "./handleRegistration.ts";

export const handleMessage = (connection: Connection, raw: string): void => {
  let message: Message;
  try {
    message = JSON.parse(raw);
  } catch {
    console.log("Invalid JSON");
    return;
  }

  switch (message.type) {
    case "reg":
      handleRegistration(connection, message);
      break;

    default:
      console.log(`Unknown command type: ${message.type}`);
  }
};
