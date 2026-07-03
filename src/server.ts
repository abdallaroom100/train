import app from "./app.ts";
import connectDB from "./config/connectDB.ts";
import getEnv from "./utils/getEnv.ts";

connectDB();

app.listen(getEnv("PORT", 4000), () => {
  console.log("server connected successfully");
});
