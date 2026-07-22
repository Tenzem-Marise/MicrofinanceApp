import React from 'react'

const HeaderBox = ( {type = "title", title, subtext, user}: HeaderBoxProps) => {
  return (
    <div className='"header-box'>
        <h1 className='header-2'>
            {title}
            {type==='greeting' && (
                <span className="text-blue-500 font-bold">
                    &nbsp;{user}
                </span>
            )}
        </h1>
        <p className='header-box-subtext'>{subtext}</p>
    </div>
  )
}

export default HeaderBox