import { Message } from "../models/message.ts";
import { Connection } from "../ws/connection.ts";
import { handleAddShips } from "./handleAddShips.ts";
import { handleAddUserToRoom } from "./handleAddUserToRoom.ts";
import { handleCreateRoom } from "./handleCreateRoom.ts";
import { handleRegister } from "./handleRegister.ts";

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
      handleRegister(connection, message);
      break;

    case "create_room":
      handleCreateRoom(connection);
      break;

    // case "add_user_to_room":
    //   handleAddUserToRoom(connection, message);
    //   break;

    // case "add_ships":
    //   handleAddShips(message);
    //   break;

    default:
      console.log(`Unknown command type: ${message.type}`);
  }
};
