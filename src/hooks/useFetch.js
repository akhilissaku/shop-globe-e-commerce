import { useEffect, useState } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(json => setData(json.products || []))
      .catch(err => setError(err));
  }, [url]);

  return { data, error };
};

export default useFetch;
