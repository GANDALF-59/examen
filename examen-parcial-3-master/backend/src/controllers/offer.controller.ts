import { Request, Response } from "express"
import { Offer } from "../models/index.ts";

interface OfferControllerDependencies {
    generateCode: () => string
}

export const createOfferController = ({
    generateCode
}: OfferControllerDependencies) => {

    const createOffer = async (req: Request, res: Response) => {
        try {
            const { name, discountPercentage } = req.body

            if (
                typeof name !== "string" ||
                name.trim().length < 1 ||
                name.trim().length > 255 ||
                !Number.isInteger(discountPercentage) ||
                discountPercentage < 1 ||
                discountPercentage > 100
            ) {
                return res.status(400).json({
                    message: "Invalid offer data"
                })
            }

            const offer = await Offer.create({
                name: name.trim(),
                code: generateCode(),
                discountPercentage,
                isUsed: false
            })

            return res.status(201).json(offer)
        } catch (er) {
            console.log("internal server error" + er)

            return res.status(500).json({
                message: "Internal server error"
            })
        }
    }

    const getOffers = async (_req: Request, res: Response) => {
        try {
            const offers = await Offer.findAll({
                where: {
                    isUsed: false
                },
                order: [["id", "ASC"]],
                attributes: [
                    "id",
                    "name",
                    "code",
                    "discountPercentage",
                    "isUsed"
                ]
            })

            return res.status(200).json(offers)
        } catch (er) {
            console.log("internal server error" + er)

            return res.status(500).json({
                message: "Internal server error"
            })
        }
    }

    return {
        createOffer,
        getOffers
    }
}