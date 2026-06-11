import express from 'express'
import * as scoreController from '../controllers/scoreController'

const router = express.Router()

router.get('/', scoreController.getAllScores)
router.get('/:id', scoreController.getScoreById)
router.post('/', scoreController.createScore)
router.put('/:id', scoreController.updateScore)
router.delete('/:id', scoreController.deleteScore)

export default router
