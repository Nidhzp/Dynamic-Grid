import React, { useState, useEffect, useRef } from 'react';
import { initializeGrid, computeNextGeneration } from './pattern';
import './App.css';

// A presentational component for the grid
const Grid = ({ grid }) => {
  return (
    <div
      className="grid-container"
      style={{
        '--rows': grid.length,
        '--cols': grid[0]?.length || 0,
      }}
    >
      {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div
            key={rowIndex + '-' + colIndex}
            className="grid-cell"
            // This is the corrected style syntax
            style={{ backgroundColor:'rgb(0,' + cell+ ',' + cell + ')' }}
          />
        ))
      )}
    </div>
  );
};

// The main application component
const App = () => {
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(10);
  const [grid, setGrid] = useState(() => initializeGrid(20, 10));
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Re-initialize the grid when rows or cols change
  useEffect(() => {
    setGrid(initializeGrid(rows, cols));
  }, [rows, cols]);

  // Manages the animation loop
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setGrid(prevGrid => computeNextGeneration(prevGrid, rows, cols));
      }, 50); // Adjust interval for speed
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current); // Cleanup on unmount
  }, [isRunning, rows, cols]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);

  // Handles grid size changes from the input fields
  const handleSizeChange = (e) => {
    const { name, value } = e.target;
    const size = Math.max(5, parseInt(value, 10));
    if (name === 'rows') {
      setRows(size);
    } else {
      setCols(size);
    }
  };

  return (
    <div className="app-container">
      <h1>Dynamic Grid Pattern</h1>
      <div className="controls-container">
        <label>Rows:
          <input
            type="number"
            name="rows"
            value={rows}
            onChange={handleSizeChange}
            min="5"
          />
        </label>
        <label>Columns:
          <input
            type="number"
            name="cols"
            value={cols}
            onChange={handleSizeChange}
            min="5"
          />
        </label>
        <button onClick={handleStart} disabled={isRunning}>Start</button>
        <button onClick={handleStop} disabled={!isRunning}>Stop</button>
      </div>
      <Grid grid={grid} />
    </div>
  );
};

export default App;