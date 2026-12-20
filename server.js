import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/index.js"
import morgan from "morgan";

dotenv.config();
connectDB().catch(console.dir);

const app = express();
// Morgan middleware
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use('/',routes);

const port = process.env.PORT || 5001 ;
app.listen(port, ()=>{
 console.log(`server is listening on port ${port}`)
})
