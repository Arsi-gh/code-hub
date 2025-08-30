import CodeWrapper from '@/components/codeWrapper'
import Title from '@/components/title'
import React from 'react'

const codeString = `"use client"
import React from 'react'
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export default function ProgressBar() {
  return (
    <NextNProgress color="#"/>
  )
}`

export default function Home() {
  return (
    <main className='w-full p-3 space-y-3'>
      <Title id="Progress bar" text="Progress bar"/>
      <CodeWrapper code={codeString}></CodeWrapper>
    </main>
  )
}
