import { Server } from "socket.io";

class socketService {
  private _io: Server;

  constructor() {
    this._io = new Server(
      {
        cors:{
          allowedHeaders:['*'],
          origin:'*'
        }
      }
    );
    console.log("Socket Service Initialized");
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
        console.log("New Message received: ", message);
      });
    });
  }
}

export default socketService;
