import React from 'react';
import './style.css';
import { useDebounce } from './useDebounce.js';
export default function App() {
  const [data, setData] = React.useState('');
  const debounce = useDebounce(data, 3000);
  console.log(debounce, 'Debounce is Working..........');

  return (
    <div>
      <h1>Search Input :- {debounce}</h1>
      <input
        type="text"
        placeholder="Type Here to Search...."
        value={data}
        onChange={(e) => setData(e.target.value)}
      />
    </div>
  );
}
