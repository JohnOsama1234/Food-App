import React from 'react'

export default function Sidebar({ logout }) {
 
  return (
    <div>Sidebar
      <button className='btn btn-primary' onClick={() => logout()}>Log out</button>
    </div>
  )
}
