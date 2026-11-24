import { useState } from "react";

// Folie 5
export default function SnapshotDemo() {
  const [count, setCount] = useState(0);

  // Falsch
  function handleClickFalsch() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  // Richtig
  function handleClickRichtig() {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  }

  return (
    <div className="card">
      <h2>State ist ein Snapshot</h2>
      <p className="zahl">{count}</p>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
      <button type="button" className="falsch" onClick={handleClickFalsch}>+3 falsch</button>
      <button type="button" className="richtig" onClick={handleClickRichtig}>+3 richtig</button>
    </div>
  );
}
