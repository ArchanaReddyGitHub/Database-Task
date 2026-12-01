import express from "express";
import {
    getPosts,
    addPosts,
    updatePosts,
    delPosts
} from "../controllers/contentcontroller.js";

const contentrouter = express.Router();

contentrouter.get('/getPosts', getPosts);

contentrouter.post('/addPosts', addPosts);

contentrouter.patch('/updatePosts/:id', updatePosts);

contentrouter.delete('/delPosts/:id', delPosts);

export default contentrouter;