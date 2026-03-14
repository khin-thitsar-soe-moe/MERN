const express = require('express')
const router = express.Router()
const NewsController = require('../controller/NewsController')
const { body } = require('express-validator');
const validationHandler = require('../validations/validationHandler')
router.get('', NewsController.index)
router.post('',
    [
     body('title').notEmpty(),
     body('description').notEmpty(),
     body('author').notEmpty(),
     body('type').notEmpty(),   
    ]
    ,validationHandler,NewsController.store)
router.get('/:id', NewsController.show)
router.delete('/:id', NewsController.destroy)
router.patch('/:id', NewsController.update)

module.exports = router