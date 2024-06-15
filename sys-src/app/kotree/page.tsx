import React from 'react'
import TreeContainer from './TreeContainer'

const TournamentTree = () => {
  return (
    <div>
      <div>Tournament Tree</div>
      <TippDataProvider>
          <TreeContainer />
      </TippDataProvider>
    </div>
  )
}

export default TournamentTree
