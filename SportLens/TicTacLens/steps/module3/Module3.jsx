
import React, { useMemo, useState } from "react";

import "./Module3.css";

import {
  createNumericMatrix,
  detectAllPatterns,
} from "../../math/module3Math";

function MatrixTable({ data, title }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h4>{title}</h4>

      <div style={{ overflowX: "auto" }}>
        <table style={styles.matrix}>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
function MatrixTable({ data, title, rowLabels = false }) {
  return (
    <div className="module3-matrix-block">
      <h4>{title}</h4>

      <div className="module3-table-wrapper">
        <table className="module3-table">
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {rowLabels && <th>P{i + 1}</th>}

                {row.map((value, j) => (
                  <td key={j}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VectorDisplay({ values, title }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h4>{title}</h4>

      <div style={styles.vector}>
        {values.map((value, index) => (
          <span key={index} style={styles.vectorCell}>
    <div className="module3-vector-block">
      <h4>{title}</h4>

      <div className="module3-vector">
        {values.map((value, index) => (
          <span
            className="module3-vector-cell"
            key={index}
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Module3() {
  const [size, setSize] = useState(3);

  const [board, setBoard] = useState(() =>
    createNumericMatrix(3)
  const [board, setBoard] = useState(
    () => createNumericMatrix(3)
  );

  const calculations = useMemo(
    () => detectAllPatterns(board),
    [board]
  );

  const { x, W, scores, results } = calculations;

  // Change a cell: Empty -> X -> O -> Empty.
  function updateCell(row, col) {
    setBoard((previous) =>
      previous.map((currentRow, i) =>
        currentRow.map((value, j) => {
          if (i !== row || j !== col) return value;
          if (i !== row || j !== col) {
            return value;
          }

          return value === 0
            ? 1
            : value === 1
              ? -1
              : 0;
        })
      )
    );
  }

  function changeSize(newSize) {
    setSize(newSize);
    setBoard(createNumericMatrix(newSize));
  }

  function resetBoard() {
    setBoard(createNumericMatrix(size));
  }

  function loadExample() {
    if (size !== 3) return;

    setBoard([
      [1, 1, 1],
      [-1, 0, -1],
      [0, 0, 0],
    ]);
  }

  function resetBoard() {
    setBoard(createNumericMatrix(size));
  }

  const symbol = (value) => {
    if (value === 1) return "X";
    if (value === -1) return "O";
    return "";
  };

  return (
    <div style={styles.container}>
      <h2>Module 3: Simultaneous Pattern Detection</h2>

      <p style={styles.description}>
        Explore how multiple winning patterns can be detected
        using matrix-vector multiplication.
      </p>

      {/* BOARD SIZE */}
      <section style={styles.section}>
        <h3>1. Select Board Size</h3>

        {[3, 5].map((n) => (
          <button
            key={n}
            onClick={() => changeSize(n)}
            style={{
              ...styles.button,
              background: size === n ? "#2459a6" : "#444",
            }}
          >
            {n} × {n}
          </button>
        ))}

        <button style={styles.button} onClick={loadExample}>
          Load PDF Example
        </button>

        <button style={styles.button} onClick={resetBoard}>
          Reset
        </button>
      </section>

      {/* EDITABLE BOARD */}
      <section style={styles.section}>
        <h3>2. Game Board</h3>

        <p>
          Click a cell to cycle through X, O and Empty.
          X = 1, O = -1, Empty = 0.
        </p>

        <div
          style={{
            ...styles.board,
            gridTemplateColumns: `repeat(${size}, minmax(40px, 65px))`,
          }}
  function symbol(value) {
    if (value === 1) return "X";
    if (value === -1) return "O";
    return "";
  }

  return (
    <main className="module3-container">

      {/* HEADER */}

      <header className="module3-header">
        <p className="module3-label">
          TICTACLENS · MODULE III
        </p>

        <h2>Simultaneous Pattern Detection</h2>

        <p>
          Explore how multiple winning patterns can be
          detected using matrix-vector multiplication.
        </p>
      </header>

      {/* BOARD SIZE */}

      <section className="module3-section">
        <h3>1. Select Board Size</h3>

        <div className="module3-controls">
          {[3, 5].map((n) => (
            <button
              type="button"
              key={n}
              className={`module3-button ${
                size === n ? "active" : ""
              }`}
              aria-pressed={size === n}
              onClick={() => changeSize(n)}
            >
              {n} × {n}
            </button>
          ))}

          <button
            type="button"
            className="module3-button"
            onClick={loadExample}
            disabled={size !== 3}
          >
            Load PDF Example
          </button>

          <button
            type="button"
            className="module3-button"
            onClick={resetBoard}
          >
            Reset Board
          </button>
        </div>
      </section>

      {/* GAME BOARD */}

      <section className="module3-section">
        <h3>2. Interactive Game Board</h3>

        <p className="module3-description">
          Click a cell to cycle through X, O and Empty.
        </p>

        <div
          className="module3-board"
          style={{ "--board-size": size }}
          role="group"
          aria-label={`${size} by ${size} game board`}
        >
          {board.map((row, i) =>
            row.map((value, j) => (
              <button
                key={`${i}-${j}`}
                onClick={() => updateCell(i, j)}
                style={{
                  ...styles.cell,
                  color: value === 1 ? "#2563eb" :
                    value === -1 ? "#e07836" : "#777",
                }}
                type="button"
                key={`${i}-${j}`}
                className={`module3-cell ${
                  value === 1
                    ? "is-x"
                    : value === -1
                      ? "is-o"
                      : ""
                }`}
                aria-label={`Row ${i + 1}, column ${j + 1}: ${
                  symbol(value) || "empty"
                }`}
                onClick={() => updateCell(i, j)}
              >
                {symbol(value) || "·"}
              </button>
            ))
          )}
        </div>
      </section>

      {/* MATRIX A */}
      <section style={styles.section}>
        <h3>3. Game Matrix A</h3>

        <p>
          Each board symbol is converted into its numerical
          representation.
        </p>

        <MatrixTable data={board} title="A =" />
      </section>

      {/* VECTOR X */}
      <section style={styles.section}>
        <h3>4. Row-wise Vectorization</h3>

        <p>
          Convert matrix A into a column vector by arranging
          its entries row by row.
        </p>

        <p><strong>x = vec(A)</strong></p>

        <VectorDisplay values={x} title={`x (${x.length} × 1)`} />
      </section>

      {/* PATTERN MATRIX W */}
      <section style={styles.section}>
        <h3>5. Combined Pattern Matrix W</h3>

        <p>
          Each row of W represents one binary pattern mask.
          The matrix remains fixed while the board changes.
        </p>

        <p>
          <strong>
            W: {W.length} × {W[0]?.length || 0}
          </strong>
        </p>

        <div style={styles.scroll}>
          <table style={styles.matrix}>
            <tbody>
              {W.map((row, i) => (
                <tr key={i}>
                  <th style={styles.rowLabel}>P{i + 1}</th>

                  {row.map((value, j) => (
                    <td key={j}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={styles.note}>
          W is generated from the predefined pattern positions.
          Its dimensions depend on the selected board size.
        </p>
      </section>

      {/* MATRIX MULTIPLICATION */}
      <section style={styles.section}>
        <h3>6. Matrix-Vector Multiplication</h3>

        <p style={styles.equation}>s = Wx</p>

        <p>
          Dimensions: ({W.length} × {W[0]?.length}) ×

        <p className="module3-description">
          X = 1 &nbsp; | &nbsp; O = −1 &nbsp; | &nbsp; Empty = 0
        </p>
      </section>

      {/* GAME MATRIX */}

      <section className="module3-section">
        <h3>3. Numerical Game Matrix A</h3>

        <p className="module3-description">
          The symbols are converted into numerical values.
        </p>

        <MatrixTable
          data={board}
          title={`A (${size} × ${size})`}
        />
      </section>

      {/* VECTOR */}

      <section className="module3-section">
        <h3>4. Row-wise Vectorization</h3>

        <p className="module3-description">
          Arrange the matrix elements row by row to
          construct a column vector.
        </p>

        <div className="module3-equation">
          x = vec(A)
        </div>

        <VectorDisplay
          values={x}
          title={`Game Vector x (${x.length} × 1)`}
        />
      </section>

      {/* PATTERN MATRIX */}

      <section className="module3-section">
        <h3>5. Combined Pattern Matrix W</h3>

        <p className="module3-description">
          Each row represents one predefined winning
          pattern. W remains unchanged when the board
          configuration changes.
        </p>

        <div className="module3-equation">
          W = [p₁ᵀ ; p₂ᵀ ; ... ; pₘᵀ]
        </div>

        <p>
          Dimensions: {W.length} × {W[0]?.length || 0}
        </p>

        <MatrixTable
          data={W}
          title="Combined Pattern Matrix W"
          rowLabels
        />
      </section>

      {/* MULTIPLICATION */}

      <section className="module3-section">
        <h3>6. Simultaneous Pattern Detection</h3>

        <div className="module3-equation">
          s = Wx
        </div>

        <p className="module3-description">
          Multiply the combined pattern matrix W by the
          game vector x. Each resulting value represents
          one pattern score.
        </p>

        <p>
          ({W.length} × {W[0]?.length}) ×
          ({x.length} × 1) = ({scores.length} × 1)
        </p>

        <VectorDisplay
          values={scores}
          title={`Pattern Score Vector s (${scores.length} × 1)`}
        />
      </section>

      {/* INTERPRETATION */}
      <section style={styles.section}>
        <h3>7. Pattern Score Interpretation</h3>

        <p>
          Every score corresponds to one pattern in W.
        </p>

        <div style={styles.results}>
          {results.map((result, index) => (
            <div key={index} style={styles.resultCard}>
              <strong>P{index + 1}: {result.name}</strong>

              <div style={styles.score}>
                Score: {result.score}
              </div>

              <div>{result.label}</div>
            </div>
          title="Pattern Score Vector s"
        />
      </section>

      {/* RESULTS */}

      <section className="module3-section">
        <h3>7. Pattern Score Interpretation</h3>

        <p className="module3-description">
          Each score is interpreted using the corresponding
          pattern positions.
        </p>

        <div className="module3-results">
          {results.map((result, index) => (
            <article
              className="module3-result-card"
              key={index}
            >
              <strong>
                P{index + 1}: {result.name}
              </strong>

              <p className="module3-score">
                {result.score}
              </p>

              <p>{result.label}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MATHEMATICAL SUMMARY */}
      <section style={styles.section}>
        <h3>8. Mathematical Summary</h3>

        <p>
          The entire pattern detection process is represented
          through one matrix multiplication:
        </p>

        <p style={styles.equation}>s = Wx</p>

        <ul>
          <li>A = Numerical game matrix</li>
          <li>x = Row-wise vectorized game matrix</li>
          <li>W = Combined pattern matrix</li>
          <li>s = Vector containing all pattern scores</li>
        </ul>

        <p>
          When a board cell changes, x and s are recalculated.
          W remains unchanged.
        </p>
      </section>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    color: "inherit",
    width: "100%",
    boxSizing: "border-box",
  },

  description: {
    lineHeight: 1.6,
    opacity: 0.8,
  },

  section: {
    marginTop: 28,
    padding: 18,
    border: "1px solid #88888844",
    borderRadius: 10,
  },

  button: {
    padding: "9px 15px",
    margin: "5px",
    border: "none",
    borderRadius: 6,
    color: "white",
    cursor: "pointer",
  },

  board: {
    display: "grid",
    gap: 5,
    marginTop: 15,
    width: "fit-content",
  },

  cell: {
    height: 55,
    border: "1px solid #88888855",
    borderRadius: 5,
    fontSize: 25,
    fontWeight: "bold",
    background: "#88888818",
    cursor: "pointer",
  },

  matrix: {
    borderCollapse: "collapse",
    marginTop: 10,
    fontFamily: "monospace",
  },

  vector: {
    display: "flex",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 10,
  },

  vectorCell: {
    padding: "9px 12px",
    border: "1px solid #88888855",
    borderRadius: 5,
    fontFamily: "monospace",
    minWidth: 20,
    textAlign: "center",
  },

  scroll: {
    overflowX: "auto",
    maxHeight: 350,
    overflowY: "auto",
  },

  rowLabel: {
    padding: 8,
  },

  results: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 10,
  },

  resultCard: {
    border: "1px solid #88888855",
    padding: 12,
    borderRadius: 7,
    lineHeight: 1.7,
  },

  score: {
    fontWeight: "bold",
    marginTop: 5,
  },

  equation: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    padding: 15,
  },

  note: {
    fontSize: 13,
    opacity: 0.7,
  },
};

      {/* SUMMARY */}

      <section className="module3-section">
        <h3>8. Mathematical Summary</h3>

        <div className="module3-equation">
          s = Wx
        </div>

        <ul>
          <li>A: Numerical game matrix</li>
          <li>x: Row-wise vectorized game matrix</li>
          <li>W: Combined pattern matrix</li>
          <li>s: Pattern score vector</li>
        </ul>

        <p className="module3-description">
          Whenever the game board changes, the input
          vector and resulting scores are recalculated.
          The predefined pattern matrix remains fixed.
        </p>
      </section>

    </main>
  );
}
