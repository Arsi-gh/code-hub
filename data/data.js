const datas = [
    {idTag : "" , category : "" , title : "" , code : progressBar},
]

const progressBar = `"use client"
import React from 'react'
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export default function ProgressBar() {
  return (
    <NextNProgress color="#"/>
  )
}`

export const codes = datas.map(props => {
    return {id : crypto.randomUUID() , ...props}
})
