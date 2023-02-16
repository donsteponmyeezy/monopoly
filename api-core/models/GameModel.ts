import { default as mongoose, Schema } from 'mongoose'

const GameSchema = new Schema({
  gameId: {
    required: true,
    type: String
  },
  name: {
    required: true,
    type: String
  },
  alias: {
    required: true,
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  prizePercent: {
    type: Number,
    required: true
  },
  jackpotPercent: {
    type: Number,
    required: true
  },
  profitPercent: {
    type: Number,
    required: true
  },
  profitWallet: {
    type: String,
    required: true
  },
})

export default mongoose.models.Game || mongoose.model("Game", GameSchema)