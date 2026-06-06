require('dotenv').config()
const mongoose = require('mongoose');

async function connectToDB() {
    try{
          await mongoose.connect(process.env.MONGO_URL);
          console.log("The database is connected successfully !!");
    }catch(e){
         console.log("Unable to connect to database !!");
         process.exit(1);
    }
}
module.exports = connectToDB;