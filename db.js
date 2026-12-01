import express from "express";
import mongoose from "mongoose";

const dba13 = mongoose.connect('mongodb://127.0.0.1:27017/A13DB').then(() => {
    console.log('Connected to MongoDB Successfully');
}).catch((err) => {
    console.error('Error in connecting to MongoDB:', err);
});

export default dba13;