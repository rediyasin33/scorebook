import express from 'express'
import * as certificateController from '../controllers/certificateController'

const router = express.Router()

router.get('/', certificateController.getAllCertificates)
router.get('/:id', certificateController.getCertificateById)
router.post('/', certificateController.createCertificate)
router.put('/:id', certificateController.updateCertificate)
router.delete('/:id', certificateController.deleteCertificate)

export default router
