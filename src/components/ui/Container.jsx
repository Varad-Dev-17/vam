import React from 'react';

export function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component
      className={`w-full px-5 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </Component>
  );
}

