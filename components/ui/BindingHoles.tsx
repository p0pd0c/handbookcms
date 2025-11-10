import React from 'react';

interface BindingHolesProps {
  count?: number;
}

export const BindingHoles: React.FC<BindingHolesProps> = ({ count = 3 }) => {
  const positions = count === 3 
    ? ['top-20', 'top-[50%] -translate-y-1/2', 'bottom-20']
    : count === 4
    ? ['top-16', 'top-[38%]', 'top-[62%]', 'bottom-16']
    : ['top-20', 'bottom-20'];

  return (
    <>
      {positions.map((position, index) => (
        <div
          key={index}
          className={`absolute left-4 ${position} binding-hole`}
        />
      ))}
    </>
  );
};
