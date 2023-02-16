import { deleteGame } from '@/api-core/controllers/GameController'
import type { NextApiRequest, NextApiResponse } from 'next'

import { middleware } from '@/functions/middleware'

const handler = async (req: NextApiRequest, res: NextApiResponse<any>): Promise<void> => {
  if(await middleware(req, res)){
    await deleteGame(req, res)
  }
}

export default handler
