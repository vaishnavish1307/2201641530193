import { v4 as uuidv4 } from "uuid";

export const generateShortCode = () => {
  return uuidv4().slice(0, 6); // 6-char unique code
};

export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
