export const parseRoomId = (data: string): string | null => {
  try {
    const parsed = JSON.parse(data);
    if (
      parsed &&
      typeof parsed === "object" &&
      "indexRoom" in parsed &&
      typeof parsed.indexRoom === "string"
    ) {
      return parsed.indexRoom;
    }
    return null;
  } catch {
    return null;
  }
};
