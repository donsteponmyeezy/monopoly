import type { NextApiRequest, NextApiResponse } from 'next'
import UserModel from "../models/UserModel";
import Joi from "joi";
import * as web3 from "@solana/web3.js";
import bs58 from 'bs58';
import { createAssociatedTokenAccountInstruction, createTransferInstruction, getAssociatedTokenAddressSync } from '@solana/spl-token';
import { $JAVA_DECIMALS, $JAVA_MINT, MIN_SOL_BALANCE } from '@/utils/constant';
import { getTokenAccountInfo } from '@/utils/spl-utils/common';

const CLUSTER_ENDPOINT =
  process.env.CLUSTER_ENDPOINT || "https://api.devnet.solana.com/";
const connection = new web3.Connection(CLUSTER_ENDPOINT);
const poolSecretKeyStr = process.env.POOL_SECRET_KEY || "";
const poolSecretKey = bs58.decode(poolSecretKeyStr);
export const poolKeypair = web3.Keypair.fromSecretKey(poolSecretKey);

export const depositCredit = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const DepositSchema = Joi.object().keys({
      wallet: Joi.string().required(),
      amount: Joi.number().required(),
      nonce: Joi.string().required()
  })

  const inputValidation = DepositSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  //Find user
  let foundUser
  try {
      foundUser = await UserModel.findOne({wallet: body.wallet}).exec()
  } catch (e) {
      console.log(e)
      return res.status(500).json({error: "db error!"});
  }

  if(!!foundUser) {
    const vaultSecretkey = foundUser.vault_secretkey;
    const vaultKeypair = web3.Keypair.fromSecretKey(bs58.decode(vaultSecretkey));
    const tokenInfo = await getTokenAccountInfo(connection, vaultKeypair.publicKey, $JAVA_MINT)
    const solBalance = await connection.getBalance(vaultKeypair.publicKey);
    if(solBalance < MIN_SOL_BALANCE){
      return res.status(400).json({error: "Insufficient Sol balance!"});
    }
    if(!tokenInfo || tokenInfo?.uiAmount < body.amount) {
        return res.status(400).json({error: "Insufficient token balance!"});
    }
    let amount = tokenInfo?.uiAmount * $JAVA_DECIMALS;
    // vault to poolKeypair with deposit amount
    const result = await send(vaultKeypair, poolKeypair.publicKey, amount, vaultKeypair, connection);
    if(result){
      const newCredit = foundUser.credit + amount;

      const filter = { wallet: body.wallet };
      const updateUser = {
          $set: {
            credit: newCredit
          },
      };
      await UserModel.updateOne(filter, updateUser);
  
      return res.status(200).json({success: "Deposited successfully!"});
    }
    else {
      return res.status(400).json({error: "failed!"});
    }
    
  }
  return res.status(400).json({error: "Invalid user!"});

};
export const withdrawCredit = async function (req: NextApiRequest, res: NextApiResponse) {
  const { body } = req

  // Validate form
  const WithdrawSchema = Joi.object().keys({
      wallet: Joi.string().required(),
      amount: Joi.number().required(),
      nonce: Joi.string().required()
  })

  const inputValidation = WithdrawSchema.validate(body)
  if(!!inputValidation.error) return res.status(400).json({error: inputValidation.error.details[0].message})

  //Find user
  let foundUser
  try {
      foundUser = await UserModel.findOne({wallet: body.wallet}).exec()
  } catch (e) {
      console.log(e)
      return res.status(500).json({error: "db error!"});
  }

  if(!!foundUser) {
    const poolSecretKey = bs58.decode(poolSecretKeyStr);
    const poolKeypair = web3.Keypair.fromSecretKey(poolSecretKey);
    const userPubkey = new web3.PublicKey(body.wallet);
    
    const withdrawAmount = body.amount * $JAVA_DECIMALS;
    if(foundUser.credit < withdrawAmount) {
        return res.status(400).json({error: "Insufficient balance!"});
    }
    // poolKeypair to user wallet with withdraw amount
    const result = await send(poolKeypair, userPubkey, withdrawAmount, poolKeypair, connection, "finalized");
    if(result){
      const newCredit = foundUser.credit - withdrawAmount;
      const filter = { wallet: body.wallet };
      const updateUser = {
          $set: {
            credit: newCredit
          },
      };
      await UserModel.updateOne(filter, updateUser);
    }
    else {
      return res.status(400).json({error: "failed!"});
    }

    return res.status(200).json({success: "Withdawn successfully!"});
  }
  return res.status(400).json({error: "Invalid user!"});
};

export async function send(
  from: web3.Keypair,
  to: web3.PublicKey,
  amount: number,
  payer: web3.Keypair = from,
  conn: web3.Connection = connection,
  commitment: web3.Commitment = "confirmed"
) {
  try{
    const curAta = getAssociatedTokenAddressSync($JAVA_MINT, from.publicKey)
    const ata = getAssociatedTokenAddressSync($JAVA_MINT, to)
    const ataAccount = await connection.getAccountInfo(ata)
    let recentBlockhash = await conn.getLatestBlockhash();
    let manualTransaction = new web3.Transaction();
    manualTransaction.feePayer = payer.publicKey;
    manualTransaction.recentBlockhash = recentBlockhash.blockhash;
    if(!ataAccount){
      manualTransaction.add(
        createAssociatedTokenAccountInstruction(
          payer.publicKey,
          ata,
          to,
          $JAVA_MINT,
        )
      );
    }
    manualTransaction.add(
      createTransferInstruction(
        curAta,
        ata,
        from.publicKey,
        amount
      )
    );
    const tx = await web3.sendAndConfirmTransaction(conn, manualTransaction, payer.publicKey.equals(from.publicKey) ? [from] : [from, payer], 
    {
      commitment,
    });
  }
  catch(e){
    console.log(e)
    return false
  }
  return true
}
