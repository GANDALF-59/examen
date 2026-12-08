import { Router } from "express";
import { OfferController } from "../controllers/offer.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { createProductValidator, productIdValidator, updateProductValidator } from "../validators/product.ts";
import { validate } from "../middlewares/validateData.ts";


export class ProductRoutes {
    static get router(): Router {
        const router = Router();
        const offerController = new OfferController();

        router.get('/', paginationValidator, validate, offerController.getOffers);
        router.post('/', createProductValidator, validate, offerController.createOffer);
        return router;
    }
}

