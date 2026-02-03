import React from 'react';

const CoffeeSupport = () => {
  const handleClick = () => {
    window.open('https://www.buymeacoffee.com/yourusername', '_blank');
  };

  return (
    <div>
      <button onClick={handleClick}>
        ☕ Buy the Founder a Coffee (Optional)
      </button>
    </div>
  );
};

export default CoffeeSupport;
