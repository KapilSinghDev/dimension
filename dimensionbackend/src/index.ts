import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { AppDataSource } from "./data-source";
import { json } from "express";
import { authRoutes } from "./routes/authroutes";
import { issueRouter } from "./routes/issueroutes";
import { teamRoute } from "./routes/teamroutes";
import { Projectroutes } from "./routes/projectroutes";
import cors from "cors";
import { s3MediaRoutes } from "./routes/s3.routes";
import organisationRouter from "@/routes/orgroutes";
import { ResourceRouter } from "./routes/resourceroutes";
import { testConnection } from "../lib/redis";
import { Server } from "socket.io";
import { createServer } from "node:http";
// import "multer";
const PORT = 8000;
const corsConfiguration = {
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true,
};

AppDataSource.initialize()
  .then(async () => {
    const app = express();
    app.use(cors(corsConfiguration));
    // app.use(express.urlencoded({ extended: true }));
    app.use(json());
    const routes_user = new authRoutes();
    app.use(routes_user.publishAuthRoutes());
    const routes_issue = new issueRouter();
    app.use(routes_issue.publishIssueRouter());
    const routes_team = new teamRoute();
    app.use(routes_team.publishTeamRoutes());
    const routes_projects = new Projectroutes();
    app.use(routes_projects.publishProjectRoutes());
    const media_routes = new s3MediaRoutes();
    app.use(media_routes.publishMediaRoutes());
    const dimension_app_router = express.Router();
    const resource_routes = new ResourceRouter();
    app.use(resource_routes.getRouter());
    dimension_app_router.use(routes_user.publishAuthRoutes());
    dimension_app_router.use(routes_issue.publishIssueRouter());
    dimension_app_router.use(routes_team.publishTeamRoutes());
    dimension_app_router.use(routes_projects.publishProjectRoutes());
    dimension_app_router.use(media_routes.publishMediaRoutes());
    dimension_app_router.use(organisationRouter);
    dimension_app_router.use(resource_routes.getRouter());
    dimension_app_router.get("/", (req, res) => {
      res.send("Dimension backend running");
    });
    app.use("/dimension/api", dimension_app_router);
    const httpServer = createServer(app);
    const io = new Server(httpServer, { cors: corsConfiguration });
    io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      socket.on(
        "chat:message",
        (msg: { text: string }, acknowledge?: (response: string) => void) => {
          acknowledge?.("Received");
          socket.broadcast.emit("chat:message", msg);
        },
      );

      socket.on("disconnect", (reason) => {
        console.log("Client disconnected:", socket.id, reason);
      });
    });

    httpServer.listen(PORT, () => {
      console.log("Dimension app running on port ", PORT);
    });
  })
  .catch((error) => console.log(error));
testConnection();
