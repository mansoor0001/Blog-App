import app from "./app.js";
import dotenv from "dotenv"
import { connectDB } from "./db/db.js";

dotenv.config({
    path: "./.env"
});

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.on("error", () => {
            console.log("Something went wrong at connecting to the database");
        })

        app.listen(PORT, () => {
            console.log(`Server is listening at : ${PORT}`);

        })
    }).catch((error) => {
        console.log("Something went wrong at connecting to the database :", error);

    })

