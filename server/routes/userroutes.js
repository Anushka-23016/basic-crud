// backend route
// will  connect it with controller fn create  
// whenever frontend sends data it is received by route 
import express from "express"
import { create, getallusers, getuserbyid, update ,deleteuser} from "../controller/usercontroller.js"

const route = express.Router();
//whenever a post request comes  create will handle it 
route.post("/user",create)
//users plural just for naming 
route.get("/users",getallusers)
route.get("/user/:id",getuserbyid)
route.put("/update/user/:id",update)
//updated data we pass in postman json in writing area
route.delete("/delete/user/:id",deleteuser);


export default route;

