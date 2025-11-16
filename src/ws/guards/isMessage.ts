import { Message } from "../../models/message.ts";

export const isMessage = (obj: unknown): obj is Message => {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }

  if (!hasKey(obj, "type") || typeof obj["type"] !== "string") return false;
  if (!hasKey(obj, "id") || typeof obj["id"] !== "number") return false;
  if (!hasKey(obj, "data") || typeof obj["data"] !== "string") return false;

  return true;
};

const hasKey = <K extends string>(
  obj: object,
  key: K
): obj is Record<K, unknown> => key in obj;
