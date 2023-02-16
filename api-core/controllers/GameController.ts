import { Keypair } from "@solana/web3.js";
import type { NextApiRequest, NextApiResponse } from 'next'
import Joi from "joi"
import GameModel from "../models/GameModel";

export const addGame = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const ValidSchema = Joi.object().keys({
      name: Joi.string().required(),
      prizePercent: Joi.number().required(),
      jackpotPercent: Joi.number().required(),
      profitPercent: Joi.number().required(),
      profitWallet: Joi.string().required()
  })

  const inputValidation = ValidSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  const gameId = Keypair.generate().publicKey.toString();
  const {
    name,
    prizePercent,
    jackpotPercent,
    profitPercent,
    profitWallet
  } = body;
  const game = new GameModel({
    gameId,
    name,
    prizePercent,
    jackpotPercent,
    profitPercent,
    profitWallet
  });
  try {
    await game.save();
  } catch (e) {
    console.log(e);
    return res.status(500);
  }
  return res.status(200).json({ game });
}

export const deleteGame = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const ValidSchema = Joi.object().keys({
      gameId: Joi.string().required(),
  })

  const inputValidation = ValidSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  const {
    gameId
  } = body;
  
  let foundGame;
  try {
    foundGame = await GameModel.findOne({ gameId }).exec();
  } catch (e) {
    return res.status(400).json({ error: "The game doesn't exist!" });
  }
  if(!!foundGame){
    const filter = { gameId };
    await GameModel.deleteOne(filter);

    return res.status(200).json({success: "Deleted successfully!"});
  }
  return res.status(400).json({ error: "The game doesn't exist!" });
}
export const updateGameProfits = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const ValidSchema = Joi.object().keys({
      gameId: Joi.string().required(),
      prizePercent: Joi.number().required(),
      jackpotPercent: Joi.number().required(),
      profitPercent: Joi.number().required(),
  })

  const inputValidation = ValidSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  // See if game already exists
  let foundGame;
  try {
    foundGame = await GameModel.findOne({ gameId: body.gameId }).exec();
  } catch (e) {
    return res.status(400).json({ error: "The game doesn't exist!" });
  }
  if(!!foundGame){
    const {
      gameId,
      prizePercent,
      jackpotPercent,
      profitPercent,
    } = body;
    const filter = { gameId };
    const updateGame = {
        $set: {
          prizePercent,
          jackpotPercent,
          profitPercent,
        },
    };
    await GameModel.updateOne(filter, updateGame);

    return res.status(200).json({success: "Updated successfully!"});
  }
  return res.status(400).json({ error: "The game doesn't exist!" });
}

export const updateGameName = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const ValidSchema = Joi.object().keys({
      gameId: Joi.string().required(),
      name: Joi.string().required(),
  })

  const inputValidation = ValidSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  // See if game already exists
  let foundGame;
  try {
    foundGame = await GameModel.findOne({ gameId: body.gameId }).exec();
  } catch (e) {
    return res.status(400).json({ error: "The game doesn't exist!" });
  }
  if(!!foundGame){
    const {
      gameId,
      name,
    } = body;
    const filter = { gameId };
    const updateGame = {
        $set: {
          name,
        },
    };
    await GameModel.updateOne(filter, updateGame);

    return res.status(200).json({success: "Updated successfully!"});
  }
  return res.status(400).json({ error: "The game doesn't exist!" });
}
export const getGameInfo = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const ValidSchema = Joi.object().keys({
      gameId: Joi.string().required(),
  })

  const inputValidation = ValidSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  // See if game already exists
  let foundGame;
  try {
    foundGame = await GameModel.findOne({ gameId: body.gameId }).exec();
  } catch (e) {
    return res.status(400).json({ error: "The game doesn't exist!" });
  }
  if(!!foundGame){
    
    return res.status(200).json({game: foundGame});
  }
  return res.status(400).json({ error: "The game doesn't exist!" });
}

export const getGameInfos = async function (req: NextApiRequest, res: NextApiResponse) {
  let foundGames;
  try {
    foundGames = await GameModel.find().exec();
  } catch (e) {
    return res.status(400).json({ error: "The games don't exist!" });
  }
  if(!!foundGames){
    
    return res.status(200).json({games: foundGames});
  }
  return res.status(400).json({ error: "The games don't exist!" });
}