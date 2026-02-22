const mongoose = require('mongoose');
const connectDB = async()=>{
    try{
       await mongoose.connect(process.env.MONGO_URL);
       console.log("Connected to the MongoDB :->");
    }
    catch(error){
        console.error("DataBase Failed ... ", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;