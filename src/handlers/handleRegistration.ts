import { Message } from "../models/message.ts";
import { Connection } from "../ws/connection.ts";
import { RegistrationResponse } from "../models/registrationResponse.ts";
import { isMessage } from "../ws/guards/isMessage.ts";
import { userStore } from "../store/userStore.ts";
import { RegistrationRequest } from "../models/registrationRequest.ts";

export const handleRegistration = (
  connection: Connection,
  message: Message
): void => {
  let parsedData: RegistrationRequest;

  if (!isMessage(message)) {
    connection.send({
      type: "reg",
      data: JSON.stringify({
        name: "",
        index: "",
        error: true,
        errorText: "Invalid message format",
      }),
      id: 0,
    });
    return;
  }

  try {
    parsedData = JSON.parse(message.data);
  } catch {
    connection.send({
      type: "reg",
      data: JSON.stringify({
        name: "",
        index: "",
        error: true,
        errorText: "Invalid JSON",
      }),
      id: 0,
    });
    return;
  }

  const user = userStore.registerOrLogin(parsedData.name, parsedData.password);
  connection.userId = user.id;

  const resp: RegistrationResponse = {
    name: user.name,
    index: user.id,
    error: false,
    errorText: "",
  };
  connection.send({ type: "reg", data: JSON.stringify(resp), id: 0 });
};
