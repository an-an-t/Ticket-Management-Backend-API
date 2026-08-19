
import { dbRunning } from "./src/db/db.js";
import app from "./src/app.js";
import dotenv from "dotenv"
dotenv.config()

dbRunning();


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})