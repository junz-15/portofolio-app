'use client';
import { useEffect, useRef, useState } from 'react';

// Pembungkus kecil agar logika dari desain (class dengan state + setState) bisa jalan di React.
export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this._update = () => {};
  }
  setState(patch) {
    const next = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, next);
    this._update();
  }
}

export function useLogic(Cls, props) {
  const [, setTick] = useState(0);
  const ref = useRef(null);
  if (!ref.current) {
    ref.current = new Cls(props);
    ref.current._update = () => setTick((t) => t + 1);
  }
  ref.current.props = props;
  useEffect(() => {
    if (ref.current.didMount) ref.current.didMount();
  }, []);
  return ref.current;
}
