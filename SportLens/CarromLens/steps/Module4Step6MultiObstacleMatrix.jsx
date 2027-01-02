import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import {
  CARROM_POCKETS,
  computeMultiObstacleObstruction,
  formatBoardNumber
} from '../math/carrom';

const DEFAULT_OBSTACLES = [
  { id: 'C2', label: 'C2', pos: [6, 5], radius: 0.4 },
  { id: 'C3', label: 'C3', pos: [4, 7], radius: 0.4 },
  { id: 'C4', label: 'C4', pos: [8, 8], radius: 0.4 }
];

export default function Module4Step6MultiObstacleMatrix({ isAdvanced }) {
  const [targetPos, setTargetPos] = useState([2, 2]);
  const [obstacles, setObstacles] = useState(DEFAULT_OBSTACLES);
  const [pocketId, setPocketId] = useState('P2');
  const [showGrid, setShowGrid] = useState(true);

  const pocket = CARROM_POCKETS.find((p) => p.id === pocketId) || CARROM_POCKETS[1];
  const analysis = useMemo(
    () => computeMultiObstacleObstruction(targetPos, pocket.position, 0.4, obstacles),
    [targetPos, pocket.position, obstacles]
  );

  const boardCoins = useMemo(
    () => [
      { id: 'C1', label: 'C1', pos: targetPos, radius: 0.4, highlight: true },
      ...analysis.results.map((r) => ({
        id: r.id,
        label: r.label,
        pos: r.pos,
        radius: r.radius,
        obstructed: r.isObstructed
      }))
    ],
    [targetPos, analysis.results]
  );

  const boardLines = useMemo(
    () => [
      {
        from: targetPos,
        to: pocket.position,
        color: analysis.results.some((r) => r.isObstructed) ? '#EF4444' : '#10B981',
        width: 2.5,
        arrow: true
      }
    ],
    [targetPos, pocket.position, analysis.results]
  );

  const handleMove = (id, coords) => {
    if (id === 'C1') {
      setTargetPos(coords);
    } else {
      setObstacles((prev) => prev.map((o) => (o.id === id ? { ...o, pos: coords } : o)));
    }
  };

  const vxRow = analysis.V[0].map((v) => formatBoardNumber(v, 1)).join(' & ');
  const vyRow = analysis.V[1].map((v) => formatBoardNumber(v, 1)).join(' & ');

  return (
    <div className="carrom-step-stack">
      <div className="carrom-card">
        <div className="carrom-toolbar-row">
          <div className="carrom-control-group">
            <div className="carrom-axis-toggle">
              {CARROM_POCKETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`carrom-toggle-btn ${pocketId === p.id ? 'active' : ''}`}
                  onClick={() => setPocketId(p.id)}
                >
                  <span>{p.id}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`carrom-toggle-btn ${showGrid ? 'active' : ''}`}
              onClick={() => setShowGrid((prev) => !prev)}
            >
              <Grid size={14} aria-hidden="true" />
              <span>{showGrid ? 'Hide Grid' : 'Show Grid'}</span>
            </button>
          </div>
          <button
            type="button"
            className="carrom-btn-secondary"
            onClick={() => {
              setTargetPos([2, 2]);
              setObstacles(DEFAULT_OBSTACLES);
              setPocketId('P2');
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="carrom-two-col">
        <section className="carrom-card carrom-board-card">
          <CarromBoard
            showStriker={false}
            showGrid={showGrid}
            hideMainCoin={true}
            extraCoins={boardCoins}
            onExtraCoinChange={handleMove}
            multiLines={boardLines}
            highlightedPocketIds={[pocket.id]}
          />
        </section>

        <section className="carrom-card">
          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Simultaneous Matrix Projection V⊥ = Q V</div>
            <div className="carrom-calc-math">
              <MathView math={`V = \\begin{bmatrix} ${vxRow} \\\\ ${vyRow} \\end{bmatrix}`} displayMode={true} />
            </div>
          </div>

          <div className="carrom-matrix-table-wrap">
            <table className="carrom-matrix-table">
              <thead>
                <tr>
                  <th>Coin</th>
                  <th>d⊥</th>
                  <th>Obstruction</th>
                </tr>
              </thead>
              <tbody>
                {analysis.results.map((r) => (
                  <tr key={r.id}>
                    <td className="row-hdr">{r.label}</td>
                    <td>{r.perpDistance.toFixed(3)}</td>
                    <td>
                      <span className={`carrom-mini-tag ${r.isObstructed ? 'warn' : 'best'}`}>
                        {r.isObstructed ? 'Yes' : 'No'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Batch Matrix Obstruction' : 'Why One Matrix Works for All Coins'}</span>
            </div>
            <p>
              Multiplying Q by V simultaneously yields perpendicular miss components for every obstacle
              coin in one matrix operation, alongside forward segment checks.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
