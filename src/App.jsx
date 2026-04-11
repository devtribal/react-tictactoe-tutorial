import { useState } from "react";

function Square({ value, onSquareClick }) {
  return <button className="square" onClick={onSquareClick}>{value}</button>;
}

function ResetButton({ onResetClick }) {
  return <button className="resetButton" onClick={onResetClick}>Play again</button>;
}

function Board({xIsNext, squares, onPlay}) {
  function handleClick(i) {
    const nextSquares = squares.slice();
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    onPlay(nextSquares);
  }

  let status;
  const winner = calculateWinner(squares);
  if (winner) {
    status = `Winner: ${winner}`;
  } else {
    xIsNext ? status = `Next turn: X` : status = `Next turn: O`;
  }

  return (
    <div className="wrapper">
      <div className="board">
        <Square value={squares[0]} onSquareClick={() => { handleClick(0) }} />
        <Square value={squares[1]} onSquareClick={() => { handleClick(1) }} />
        <Square value={squares[2]} onSquareClick={() => { handleClick(2) }} />
      </div>

      <div className="board">
        <Square value={squares[3]} onSquareClick={() => { handleClick(3) }} />
        <Square value={squares[4]} onSquareClick={() => { handleClick(4) }} />
        <Square value={squares[5]} onSquareClick={() => { handleClick(5) }} />
      </div>

      <div className="board">
        <Square value={squares[6]} onSquareClick={() => { handleClick(6) }} />
        <Square value={squares[7]} onSquareClick={() => { handleClick(7) }} />
        <Square value={squares[8]} onSquareClick={() => { handleClick(8) }} />
      </div>

      <div className="status">
        {status}
      </div>

      <div>
        <ResetButton />
      </div>
    </div>
  );
}

function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    let newHistory = history.slice(0, currentMove+1)
    setHistory([...newHistory, nextSquares]);
    setCurrentMove(newHistory.length);
    setXIsNext(!xIsNext);
  }

  function jumpTo(move) {
    move%2 === 0 ? setXIsNext(true) : setXIsNext(false);
    setCurrentMove(move);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Jump to ${move}`;
    } else {
      description = `Go to game start`;
    }

    return <button key={move} onClick={() => {jumpTo(move)}}>{description}</button>
  })

  return (
    <>
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      <div>
        <ol>
          {moves}
        </ol>
      </div>
    </>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Game;
