//people_server - Server ( Index.js )

//Step 1:Load the packages 
const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");


//Step 2: Create the express app
const app=express();

//Tell the app:"If any request has json data,understand"
app.use(express.json());

//Tell the app:"Allow other URL's to interact and share"
app.use(cors());



//Step 3: Connect to mongoDB

mongoose.connect("mongodb://127.0.0.1:27017/testdb")
///If connection works 
.then(()=> console.log("MongoDB connected!.."))
//If connections Fails
.catch(err => console.log("MongoDb Error",err));

///Step 4: Define models
const Person =mongoose.model("Person",new mongoose.Schema({name:String, age:Number}),"people",{versionKey: false} );

//Step 5: Define CRUD Routes GET/POST/PUT/DELETE

//READ-{GET} Response
//When user goes to server URL with GET Method -> Fetch all peoples from mongodb, 
// Sort name and send back as JSON to browser
//TRY CATCH METHOD !..............

app.get("/",async (_req,res) => {
    try{
        const people =await Person.find().sort({name:1});  //here people is just variable
        res.json(people); // Send the list json to browser 


       } catch(e){ 
        res.status(500).json({error:e.message});
       }
    
});
app.post("/",async (req,res) => {
    try{
        const people = await Person.create(
        {
            name: req.body.name,
            age: Number(req.body.age)
        });
        res.status(201).json(people);

       } catch(e){ 
            res.status(400).json({error: e.message})
       }
    
});



//Step 6: Start the Server
//Tell the Express to Start listerning on port 4000

app.listen(4000,()=>console.log("Express Server is running in 4000 port"))