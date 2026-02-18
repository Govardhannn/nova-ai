import app from "./src/app.js";
import { createServer } from "http";
import { Server } from "http";

const httpServer = createServer(app);

io.on("connection", (socket) => {});

const connectionString = async () => {
  httpServer.listen(3000, () => {
    console.log("server is running on the 3000");
  });
};

connectionString();
