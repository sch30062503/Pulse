import React from 'react';

interface Props {
  type: 'global' | 'niche' | 'bridger' | 'translator';
  points: number;
}

const ReputationBadge: React.FC<Props> = ({ type, points }) => {
  return (
    <div className={`badge ${type}`}>
      <span>{type.toUpperCase()}</span> - {points} pts
    </div>
  );
};

export default ReputationBadge;
