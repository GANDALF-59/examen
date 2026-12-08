import  type { Request, Response } from "express";
import { Offer } from "../models/index.ts";

export class OfferController {
  public async getOffers(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      const offset = (page - 1) * limit;
      const offers = await Offer.findAll({ limit, offset });
      const count = await Offer.count();

      res.status(200).json({
        data: offers,
        page,
        limit,
        count
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createOffer(req: Request, res: Response) {
    try {
      const offer = await Offer.create(req.body);
      offer.isUsed = false;
      await offer.save();
      res.status(201).json({ message: "offer created", offer });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }