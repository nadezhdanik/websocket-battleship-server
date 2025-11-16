import { Message } from "../models/message.ts";
import { Connection } from "../ws/connection.ts";
import { addShips } from "./addShips.ts";
import { addUserToRoom } from "./addUserToRoom.ts";
import { createRoom } from "./createRoom.ts";
import { register } from "./register.ts";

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
      {
        let roomId: string | undefined;
        try {
          const parsed = JSON.parse(message.data);
          if (
            parsed &&
            typeof parsed === "object" &&
            "indexRoom" in parsed &&
            typeof parsed.indexRoom === "string"
          ) {
            roomId = parsed.indexRoom;
          } else {
            throw new Error("Invalid add_user_to_room data");
          }
        } catch (err) {
          connection.send({
            type: "error",
            id: 0,
            data: JSON.stringify({ message: "Invalid room data" }),
          });
        }

        if (roomId) {
          addUserToRoom(connection, roomId);
        }
      }
      break;

    case "add_ships":
      const payload = JSON.parse(message.data);
      addShips(payload);
      break;

    default:
      console.log(`Unknown command type: ${message.type}`);
  }
};
