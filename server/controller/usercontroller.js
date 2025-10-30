import User from"../model/usermodel.js";
// variable create  that holds an arrow function 
// async function have promise as a return type 
// res is the response object of express
//create handles route of backend  , it save sthe data to mongodb and sends response
export  const  create = async(req , res)=>{

  try{
    //creates a new mongoose object  for that data 
    const newUser = new User(req.body);
    const{ email}= newUser;
    const userExist = await User.findOne({email});
    if(userExist)
    {
      return res.status(400).json({message:"user already exists"});

    }
    const savedData = await newUser.save();
   // res.status(200).json(savedData);
    res.status(200).json({message : "User created successfully"});

  }
  catch(error)
  {
    res.status(500).json({errorMessage :error.message});
  }

};
//for fetching from database
export const getallusers = async(req,res)=>{

  try{
    const userdata = await User.find();
    if(!userdata || userdata.length==0)
      return res.status(404).json({message:"user data not found "})
res.status(200).json(userdata);
  }
  catch(error){

    res.status(500).json({errorMessage :error.message})
  }
};
//getting user by id
export const getuserbyid=async(req,res)=>
{
  try{
const id=req.params.id;
//extracts id parameter from request url 


const userexist=await User.findById(id);
if(!userexist)
  return res.status(404).json({message:"user not found"});
res.status(200).json(userexist)
  }
  catch(error)
  {
    res.status(500).json({errorMessage :error.message});
  }
};


// update 
export const update = async(req,res)=>
{
  try{
    const id=req.params.id;

const userexist=await User.findById(id);
if(!userexist)
  return res.status(404).json({message:"user not found"});
const updateddata=await User.findByIdAndUpdate(id,req.body,{
  new:true
});
res.status(200).json({message:"user updated successfully"});

  }
  catch(error)
  {
    res.status(500).json({errorMessage :error.message});
  }
};
export const deleteuser = async(req,res)=>
{
  try{

      const id=req.params.id;

const userexist=await User.findById(id);
if(!userexist)
  return res.status(404).json({message:"user not found"});

  
  await User.findByIdAndDelete(id);
  res.status(200).json({message:"user deleted success"})


}
  catch(error)

  {
    res.status(500).json({errorMessage :error.message});

  }
};
