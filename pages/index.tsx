import React, { useEffect, useState } from 'react'
import { Button } from '@/components/common'
import { NextPage } from 'next'
import { FaArrowAltCircleDown } from 'react-icons/fa'
import { useRouter } from 'next/router'

const Index: NextPage = () => {
  const router = useRouter();
  const goToMonopoly = () => {
    router.push("/monopoly/rooms");
  }
  return (
    <main className='main grid-content inline-flex w-full space-x-4 px-4'>
      <div className='h-max w-full rounded-md p-4 ml-auto mr-auto'>
        <h2 className='mb-8 inline-flex text-slate-400'>
          <FaArrowAltCircleDown className='mr-3 self-center' /> Games
        </h2>
        <div className='grid grid-rows-4 gap-10 w-1/4'>
          <Button
            className='h-10 !min-w-[100px] text-sm border-none rounded-md bg-gray-600 font-semibold text-white shadow-md hover:bg-gray-800'
            onClick={goToMonopoly}>
              Monopoly
          </Button>
        </div>
      </div>
    </main>
  )
}

export default Index
