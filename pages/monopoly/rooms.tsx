import React, { useEffect, useState } from 'react'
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

const RoomsPage: NextPage = ({creditUpdated, setCreditUpdated} : any) => {
  return (
    <main className='main grid-content inline-flex w-full space-x-4 px-4'>
      <Rooms creditUpdated={creditUpdated} setCreditUpdated={setCreditUpdated}></Rooms>
    </main>
  )
}
export default RoomsPage
