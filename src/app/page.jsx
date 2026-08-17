import Link from 'next/link'
import React from 'react'

export default function page() {
  return (
      <main className='flex min-h-screen flex-col items-center justify-center gap-4'>
          <h1 className='text-2xl font-bold '>2TDS1</h1>
          <h2 className='text-lg'>desenvolvimento de sistemas</h2>
          <h3 className='text-base'>Front-End</h3>
          <h4 className='text-sm'>Marcelo e Thiago</h4>

          <Link href="/pac"
          className="bg-blue-600 px-4 py-2 text-white rounded-2xl hover:bg-blue-700">ir para rota</Link>
    </main>
  )
}
