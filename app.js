import express from "express";
import { router } from "./route/router.js";
import path from "node:path";

const app = express();
const port = process.env.PORT || 3000;

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use("/", router);

app.listen(port, (error) => {
  if (error) throw new Error("Server failed to start");
  console.log(`Server started on port: ${port}`);
});
