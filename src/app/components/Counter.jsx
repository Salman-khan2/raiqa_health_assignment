'use client';
import React from 'react';

// here passs the props 
const Counter = ({ count, setCount, onAdd }) => {

   
  return (
    <div className="bg-white shadow-md rounded-md p-8 mb-6 w-80 text-center">
      <h2 className="text-lg font-semibold mb-2 text-left">Counter</h2>
      <div className="flex items-center justify-center space-x-6 mb-4">
        <button
          className="border border-blue-500 text-blue-600 rounded-full w-8 h-8 text-xl"
          //counter not negative
          onClick={() => count > 0 && setCount(count - 1)}
        >
          –
        </button>
        <span className="text-2xl font-bold">{count}</span>
        <button
          className="border border-blue-500 text-blue-600 rounded-full w-8 h-8 text-xl"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
      <button
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        onClick={onAdd}
      >
        Add to List
      </button>
    </div>
  );
}

export default Counter;