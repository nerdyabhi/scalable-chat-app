import { Server } from "socket.io";

class socketService {
  private _io: Server;

  constructor() {
    this._io = new Server();
    console.log("Socket Service Initialized");
  }

  get io() {
    return this._io;
  }
}

export default socketService;
