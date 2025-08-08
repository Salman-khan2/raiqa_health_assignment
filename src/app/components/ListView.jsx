'use client';
import React, { useState } from 'react';
import Counter from './Counter';

const ListView = ()=> {
  // set the couter values
  const [count, setCount] = useState(0);
  // use state to manage the list of counter
  const [list, setList] = useState([]);
  // use to sort the counterlist
  const [isSortedDescending, setIsSortedDescending] = useState(true);

  // function to add the counter in list
  const handleAddToList = () => {
    // if the count is greater than 0 add it else dont add in counterlist
    if (count > 0) {
      // console.log('add item in list ---', count);
      setList([...list, count]);
      setCount(0);
    }
  };

  // function to remove the counter from the counterlist
  const handleRemove = (index) => {
    // console.log('Removing item at index:', index);
    const newList = [...list];
    newList.splice(index, 1);
    // console.log('Updated list after removal:', newList);
    setList(newList);
  };

  // function to rset the counterlist
  const handleReset = () => {
    setList([]);
  };

  // function for sort the counterlist
  const handleSort = () => {
    const sortedList = [...list].sort((a, b) => {
      return isSortedDescending ? b - a : a - b;
    });

    // console.log("this is  my sorted list--", sortedList);
    setList(sortedList);
    setIsSortedDescending(!isSortedDescending);
  };

  //get the hiegest adn lowest vaules for highlighting them
  let maxValue;
  let minValue;
  if(list.length > 0){
    maxValue = Math.max(...list);
    minValue = Math.min(...list);
  }
  // console.log("Max value ---->>", maxValue);
  // console.log("Min value ---->>", minValue);
  

  return (
    <div className="flex flex-col items-center">
      {/* counter component */}

      <Counter count={count} setCount={setCount} onAdd={handleAddToList} />

      {list.length > 0 && (
        <div className="bg-white shadow-md rounded-md p-6 w-80">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Numbers List</h3>
            <div className="flex space-x-2">
              <button
                className="px-2 py-1 text-sm border border-red-500 text-red-500 rounded hover:bg-red-500 hover:text-white"
                onClick={handleReset}
              >
                Reset
              </button>
              <button
                className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleSort}
              >
                Sort ↓↑
              </button>
            </div>
          </div>

          <ul className="space-y-2">
            {list.map((item, index) => (
              
              <li
                key={index}
                className= {`flex justify-between items-center p-2 rounded ${item === maxValue ? 'bg-yellow-300' : item === minValue ? 'bg-green-300' : 'bg-gray-200'}`}
              >
                <span>
                  {item === maxValue ? `${item}(Max)` : item === minValue ? `${item}(Min)` : item} <span className="text-sm text-gray-400">#{index + 1}</span>
                </span>
                <button
                  className="text-gray-500 hover:text-red-600 font-bold text-xl"
                  onClick={() => handleRemove(index)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 text-sm text-blue-500 bg-blue-100 p-2 rounded">
            Total numbers: {list.length}
          </div>
        </div>
      )}
    </div>
  );
}

export default ListView;