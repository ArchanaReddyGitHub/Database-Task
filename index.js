import express from "express";
import mongoose from "mongoose";
import dba13 from "./db.js";
import contentrouter from "./routes/contentroute.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use('/content', contentrouter);

app.get('/', (req, res) => {
    res.send("App is working");
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});