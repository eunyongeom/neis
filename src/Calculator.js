import React, { useState } from 'react';

const Calculator = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (e) => {
    setInput(input.concat(e.target.name));
  };

  const clear = () => {
    setInput('');
    setResult('');
  };

  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  const calculate = () => {
    try {
      setResult(eval(input).toString());
    } catch (err) {
      setResult('Error');
    }
  };

  return (
    <div className="calculator">
      <div className="display">
        <input type="text" value={input} readOnly />
        <div className="result">{result}</div>
      </div>
      <div className="buttons">
        <button onClick={clear} id="clear" className="operator">
          AC
        </button>
        <button onClick={backspace} id="backspace" className="operator">
          C
        </button>
        <button name="/" onClick={handleClick} className="operator">
          &divide;
        </button>
        <button name="*" onClick={handleClick} className="operator">
          &times;
        </button>
        <button name="7" onClick={handleClick}>7</button>
        <button name="8" onClick={handleClick}>8</button>
        <button name="9" onClick={handleClick}>9</button>
        <button name="-" onClick={handleClick} className="operator">
          &ndash;
        </button>
        <button name="4" onClick={handleClick}>4</button>
        <button name="5" onClick={handleClick}>5</button>
        <button name="6" onClick={handleClick}>6</button>
        <button name="+" onClick={handleClick} className="operator">
          +
        </button>
        <button name="1" onClick={handleClick}>1</button>
        <button name="2" onClick={handleClick}>2</button>
        <button name="3" onClick={handleClick}>3</button>
        <button onClick={calculate} id="result" className="operator equal">
          =
        </button>
        <button name="0" onClick={handleClick} className="zero">0</button>
        <button name="." onClick={handleClick}>.</button>
      </div>
    </div>
  );
};

export default Calculator;
