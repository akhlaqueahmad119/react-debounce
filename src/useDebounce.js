import React from 'react';
export function useDebounce(data, delay) {
  const [debounce, setDedbounce] = React.useState(data);
  React.useEffect(() => {
    let id = setTimeout(() => {
      setDedbounce(data);
    }, delay);
    return () => clearTimeout(id);
  }, [data, delay]);
  return debounce;
}
