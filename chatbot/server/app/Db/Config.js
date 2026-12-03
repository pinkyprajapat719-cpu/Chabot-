const mongoose = require('mongoose');

let ConfigDb = async () =>{
  try {
    await mongoose.connect(process.env.MONGODB_URL);
      console.log("Db connected");

  }
  catch(error) {
    console.log(error.message);
    console.log("Db not connect");

  }
}

module.exports = {ConfigDb};