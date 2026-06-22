import cron from "node-cron";
import File from "../models/File.js";
import fs from "fs";
import path from "path";

cron.schedule("*/5 * * * *", async () => {
  console.log("Running Cleaning Job...");

  try {
    const expiredFiles = await File.find({
      expiresAt: { $lt: new Date() },
    });

    for (let file of expiredFiles) {
      const filePath = file.filePath;

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      await file.deleteOne();

      console.log(`Deleted : ${filePath}`);
    }
  } catch (err) {
    console.log("Cleaning Error : ", err.message);
  }
});
