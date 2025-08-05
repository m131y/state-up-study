import { useState } from "react";
import A from "./components/A";
import B from "./components/B";

const App = () => {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  return (
    <div className="bg-red-400 min-h-screen flex justify-center items-center">
      hi
      <A count={count} increase={increase}></A>
      <B decrease={decrease}></B>
    </div>
  );
};

export default App;
