import contentmodel from "../models/contentmodel.js";


const getPosts = async (req, res) => {
    try {
        let contentlist = await contentmodel.find();
        res.json(contentlist);
    } catch (e) {
        console.log('Error fetching content:', e);
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
}

const addPosts = async (req, res) => {
    try {
        const newcontent = new contentmodel({
            title: req.body.title,
            content: req.body.content
        });
        await newcontent.save();
        res.status(201).json({
            success: true,
            message: 'Content added successfully',
            data: newcontent
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
}

const updatePosts = async (req, res) => {
    const contentId = req.params.id;
    try {
        const foundupdateContent = await contentmodel.findByIdAndUpdate(contentId, {
            title: req.body.title,
            content: req.body.content
        });
        console.log(foundupdateContent);

        if (foundupdateContent) {
            res.json({
                success: true,
                message: "Content updated successfully",
                data: foundupdateContent
            });
        }
    } catch (e) {
        console.log('Error updating content:', e);
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
}

const delPosts = async (req, res) => {
    const contId = req.params.id;
    try {
        const deletedContent = await contentmodel.findByIdAndDelete(contId);
        if (deletedContent) {
            res.json({
                success: true,
                message: "Content deleted successfully",
                data: deletedContent
            });
        }
    } catch (e) {
        console.log('Error deleting content:', e);
        res.status(500).json({
            success: false,
            message: e.message
        });
    }
}

export {
    getPosts,
    addPosts,
    updatePosts,
    delPosts
};