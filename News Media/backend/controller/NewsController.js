const News = require('../models/News')
const mongoose = require('mongoose')

const NewsController = {
    index: async (req, res) => {
        let page = req.query.page;
        let limit = 5

        let news = await News.find()
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 })

        let totalNewsCount = await News.countDocuments()
        let totalPageCount = Math.ceil(totalNewsCount / limit)

        let dataLink = {
            previousPage: page==1?false:true,
            nextPage: totalPageCount == page?false:true,
            currentPage: page,
            loopLinks: []
        }
        for(i=0 ; i<totalPageCount ; i++){
            let number = i+1
            dataLink.loopLinks.push({loopNumber:number})
        }
        let response = {
            dataLink : dataLink ,
            data : news
        }
        return res.status(200).json(response)
    },
    store: async (req, res) => {
        const { title, description, author, type } = req.body
        const news = await News.create({ title, description, author, type })
        return res.status(200).json(news)
    },
    show: async (req, res) => {
        try {
            const id = req.params.id;
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.json({ message: "There is no Id" })
            }
            const post = await News.findById(id)
            if (!post) {
                return res.json({ message: "NO data with that Id" })
            }
            return res.status(200).json({ post })
        } catch (e) {
            return res.status(500).json({ message: "The server did not reply" })
        }
    },
    destroy: async (req, res) => {
        const id = req.params.id
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.json({ message: "there is no ID" })
        }
        const post = await News.findByIdAndDelete(id)
        if (!post) {
            return res.json({ message: "There is no data with that id" })
        }
        return res.json({ message: post })
    },
    update: async (req, res) => {
        try {
            const id = req.params.id;
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.json({ message: "There is no Id" })
            }
            const post = await News.findByIdAndUpdate(id, { ...req.body })
            if (!post) {
                return res.json({ message: "NO data with that Id" })
            }
            const updatedNew = await News.findById(id)
            return res.status(200).json({ message: updatedNew })
        } catch (e) {
            return res.status(500).json({ message: "The server did not reply" })
        }
    },
}
module.exports = NewsController