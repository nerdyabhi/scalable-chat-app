import { Server } from "socket.io";
import { pub, sub } from "../config/redis";
class socketService {
  private _io: Server;

  constructor() {
    this._io = new Server({
      cors: {
        allowedHeaders: ["*"],
        origin: "*",
      },
    });

    sub.subscribe("MESSAGES");
  }

  get io() {
    return this._io;
  }

  public initListeners() {
    const io = this.io;
    console.log("initialisting socket listeners ");

    io.on("connect", (socket) => {
      console.log("New socket connected with id : ", socket.id);

      socket.on("event:message", async ({ message }) => {
        console.log("Received message: ", message);

        await pub.publish("MESSAGES", JSON.stringify({ message }));
      });
    });

    sub.on("message", async (channel, message) => {
      if (channel === "MESSAGES") {
        io.emit("message", message);
      }
    });
  }
}

export default socketService;
