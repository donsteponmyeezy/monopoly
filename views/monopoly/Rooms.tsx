/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/exhaustive-deps */
import { Button } from '@/components/common'
import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/router'
import React from 'react'
import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { FaCheck } from 'react-icons/fa'
import { setTimeout } from 'timers'
export const Rooms = ({ creditUpdated, setCreditUpdated }: any) => {
  const router = useRouter();
  const goToRoom = (num: number) => {
    router.push("/monopoly/" + num);
  }
  return (
    <main>
      <div className='grid grid-rows-4 gap-10 w-1/4'>
        <Button
          className='h-10 !min-w-[100px] text-sm border-none rounded-md bg-gray-600 font-semibold text-white shadow-md hover:bg-gray-800'
          onClick={()=>goToRoom(1)}>
            Room 1
        </Button>
        <Button
          className='h-10 !min-w-[100px] text-sm border-none rounded-md bg-gray-600 font-semibold text-white shadow-md hover:bg-gray-800'
          onClick={()=>goToRoom(2)}>
            Room 2
        </Button>
      </div>
    </main>
  )
}
