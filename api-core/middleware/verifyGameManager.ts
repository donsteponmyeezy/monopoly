import type { NextApiRequest, NextApiResponse } from 'next'
import { NextResponse } from 'next/server';
import UserModel from "../models/UserModel";

const gameManager = process.env.GAME_MANAGER || "";
export const verifyGameManager = async function (
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { body } = req;

  if (!body.wallet) {
    res.status(400).json({ error: "wallet must be strings" });
  }

  // Find user
  let foundUser;
  try {
    foundUser = await UserModel.findOne({
      wallet: body.wallet,
    }).exec();
  } catch (e) {
    console.log(e);
    return res.status(500).json({ error: "db error" });
  }

  if(!!foundUser){
    if(body.wallet !== gameManager){
      res.status(400).json({ error: "Invalid game manager!" });
    }
  }
  else {
    res.status(400).json({ error: "The user doesn't exist!" });
  }

  return true;
};
