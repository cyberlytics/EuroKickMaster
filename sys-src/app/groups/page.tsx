import React from 'react'
import Group from '../components/Group';

const GroupStage = () => {
  return (
    <div>
      Group Stage
      <Group groupName="Gruppe A" teams={groupATeams} />
    </div>
  )
}

const groupATeams = [
  { name: 'Deutschland', points: 0, goalDifference: 0 },
  { name: 'Schottland', points: 0, goalDifference: 0 },
  { name: 'Ungarn', points: 0, goalDifference: 0 },
  { name: 'Schweiz', points: 0, goalDifference: 0 },
];

export default GroupStage
