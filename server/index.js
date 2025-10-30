import express  from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import route from  "./routes/userroutes.js"
import cors  from "cors"

//object/instance of  express as to use  its function  we need a object
const app = express();
app.use(cors());
app.use(bodyParser.json());
// to read the dotenv file which we imported 
dotenv.config();
// port will be either te port we specified in env or default port take as 7000
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;
//moongoose.connect successful then .then else then .catch
//if successfult then ()=> this function run whose job is to do console.log 
// after connectiong to mongo start the server now 
  mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("db connected successfully");
    app.listen(PORT, () => {
      console.log(`server is running on port :${PORT }`);
    });
  })
  .catch((error) => console.log(error));
  // i think we just write this line for backend stuff
  app.use("/api",route);