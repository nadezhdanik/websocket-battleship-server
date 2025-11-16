import { parseRoomId } from "../helpers/parseRoomId.ts";
import { Message } from "../models/message.ts";
import { Connection } from "../ws/connection.ts";
import { addShips } from "./addShips.ts";
import { addUserToRoom } from "./addUserToRoom.ts";
import { createRoom } from "./createRoom.ts";
import { register } from "./register.ts";
import { attack } from "./attack.ts";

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
      register(connection, message);
      break;

    case "create_room":
      createRoom(connection);
      break;

    case "add_user_to_room":
      const roomId = parseRoomId(message.data);

      if (!roomId) {
        connection.send({
          type: "error",
          id: 0,
          data: JSON.stringify({ message: "Invalid room data" }),
        });
        return;
      }

      addUserToRoom(connection, roomId);
      break;

    case "add_ships":
      const payload = JSON.parse(message.data);
      addShips(payload);
      break;

    case "attack":
      const attackPayload = JSON.parse(message.data);
      attack(connection, attackPayload);
      break;

    default:
      console.log(`Unknown command type: ${message.type}`);
  }
};
