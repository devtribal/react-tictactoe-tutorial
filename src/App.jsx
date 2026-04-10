import { useState } from "react";

function Square() {
  const [value, setValue] = useState(null);
  function handleClick() {
    setValue("X");
  }
  
  return <button onClick={ handleClick }>{value}</button>;
}

function board() {
  return (
    <>
      <div>
        <Square />
        <Square />
        <Square />
      </div>
      
      <div>
        <Square />
        <Square />
        <Square />
      </div>

      <div>
        <Square />
        <Square />
        <Square />
      </div>
    </>
  );
}

export default board
