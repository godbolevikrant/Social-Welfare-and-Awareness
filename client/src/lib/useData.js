import { useEffect, useState } from 'react';
import { api } from './api.js';

// Returns { data, error, reload }
export default function useData(path) {
  const [state, setState] = useState({ data: null, error: '' });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    api(path).then((data) => live && setState({ data, error: '' }))
      .catch((error) => live && setState({ data: null, error: error.message }));
    return () => { live = false; };
  }, [path, version]);
  return { ...state, reload: () => setVersion((v) => v + 1) };
}
