import { Router } from "express"
import { createOfferController } from "../controllers/offer.controller.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts"

const router = Router()

const offerController = createOfferController({
    generateSixDigitCode
})

router.post("/offers", offerController.createOffer)
router.get("/offers", offerController.getOffers)

export default router