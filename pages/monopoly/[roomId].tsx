import React, { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/common'
import { NextPage } from 'next'
import { FaArrowAltCircleDown } from 'react-icons/fa'
import Link from 'next/link'
import { LAMPORTS_PER_SOL } from '@solana/web3.js'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useWallet } from '@solana/wallet-adapter-react'
import toast from 'react-hot-toast'
import { Select } from '@/components/common'
import { Dropdown } from '@/components/common/Dropdown'
import { Rooms } from '@/views/monopoly/Rooms'
import { Room } from '@/views/monopoly/Room'

const RoomPage: NextPage = ({creditUpdated, setCreditUpdated} : any) => {
  return (
    <main className='main grid-content inline-flex w-full !p-0 !m-0'>
      <Room creditUpdated={creditUpdated} setCreditUpdated={setCreditUpdated}></Room>
    </main>
  )
}
export default RoomPage
