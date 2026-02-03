import React from 'react';
import LobbyChat from './LobbyChat';

interface Props {
  roomId: string;
}

const NicheRoom: React.FC<Props> = ({ roomId }) => {
  return (
    <div>
      <h1>Niche Room: {roomId}</h1>
      <LobbyChat /> {/* Can later separate room-specific chat */}
    </div>
  );
};

export default NicheRoom;
