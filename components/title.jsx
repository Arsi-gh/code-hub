import React from 'react'

export default function Title({id , text}) {
  return (
    <b id={id} className='text-zinc-200 text-2xl w-full inline-block mt-3'>{text}</b>
  )
}