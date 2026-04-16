import mongoose from "mongoose";

export const db = await mongoose.connect(
    "mongodb+srv://jaumepuigsoriano:PuigPuig@carlos.h14wthm.mongodb.net/cursoNeoland",
  )
  .then(console.log("conectado console"))
  .catch((e) => {
    console.log("error");
  });
