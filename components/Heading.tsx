// *********************
// Role of the component: Simple H2 heading component
// Name of the component: Heading.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <Heading title={title} />
// Input parameters: { title: string }
// Output: h2 heading title with some styles 
// *********************

import React from 'react'

const Heading = ({ title, subtitle } : { title: string; subtitle?: string }) => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-extrabold text-[var(--text-main)] md:text-5xl">{title}</h2>
      {subtitle ? (
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--text-muted)] md:text-base">{subtitle}</p>
      ) : null}
    </div>
  )
}

export default Heading
