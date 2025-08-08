import React from 'react'

export const ArchiveBlock: React.FC<
  any & {
    id?: string
  }
> = async (props) => {
  return <div className="my-16" id={`block`}></div>
}
