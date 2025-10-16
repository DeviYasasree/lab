import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  function greetUser() {
  return "Hello from both Alice 👩‍💻 and Bob 👨‍💻!";
}



  return (
    <>
      <h1>Git Conflict Demo</h1>
      <p>{greetUser()}</p>
      <button onClick={() => setCount(count + 1)}>
        Count is {count}
      </button>
    </>
  );
}

export default App;
