import React from 'react'

const List = ({ listOfObjects }) => {
  return (
    <div className="container">
      {listOfObjects.map((object, index) => (
        <div key={index}>
          {object}
        </div>
      ))}
    </div>
  )
}

export default List