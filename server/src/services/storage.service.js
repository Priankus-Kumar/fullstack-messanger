import ImageKit from "@imagekit/nodejs";
import dotenv from "dotenv";
dotenv.config();

const storageInstance = new ImageKit({
  urlEndPoint: process.env.IK_URL,
  publicKey: process.env.IK_PUBLIC_KEY,
  privateKey: process.env.IK_PRIVATE_KEY,
});

export const sendFile = async (file, filename) => {
  try {
    const obj = {
      file: file.toString("base64"),
      fileName: filename,
      folder: "/uploads",
    };
    const response = await storageInstance.files.upload(obj);
    return response;
  } catch (error) {
    console.error("ImageKit Upload Error:", error);
    throw error;
  }
};
