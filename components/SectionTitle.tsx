// *********************
// Role of the component: Section title that can be used on any page
// Name of the component: SectionTitle.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <SectionTitle />
// Input parameters: {title: string; path: string}
// Output: div containing h1 for page title and p for page location path 
// *********************

import React from 'react'

const SectionTitle = ({title, path} : {title: string; path: string}) => {
  return (
    <div className='relative mb-6 overflow-hidden border-b border-[var(--line-soft)] bg-gradient-to-br from-[#033173] via-[#055dc5] to-[#1083ff] py-14 max-sm:py-12'>
        <div className='absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl' />
        <div className='absolute -bottom-12 left-0 h-36 w-72 bg-white/10 blur-3xl' />
        <div className='page-wrap relative'>
          <h1 className='section-title-title text-5xl text-center font-extrabold text-white md:text-6xl'>{ title }</h1>
          <p className='section-title-path mt-4 text-center text-sm font-medium tracking-wide text-blue-100 md:text-base'>{ path }</p>
        </div>
    </div>
  )
}

export default SectionTitle
