import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import {
  CARROM_POCKETS,
  computeProjectionObstruction,
  formatBoardNumber
} from '../math/carrom';

export default function Module4Step4ObstructionProjection({ isAdvanced }) {
  const [targetPos, setTargetPos] = useState([2, 2]);
  const [obstaclePos, setObstaclePos] = useState([6, 5]);
  const [pocketId, setPocketId] = useState('P2');
  const [showGrid, setShowGrid] = useState(true);

  const pocket = CARROM_POCKETS.find((p) => p.id === pocketId) || CARROM_POCKETS[1];
  const proj = useMemo(
    () => computeProjectionObstruction(targetPos, pocket.position, obstaclePos),
    [targetPos, pocket.position, obstaclePos]
  );

  const boardCoins = useMemo(
    () => [
      { id: 'C1', label: 'C1', pos: targetPos, highlight: true },
      { id: 'C2', label: 'C2', pos: obstaclePos, obstructed: proj.perpDistance < 0.8 }
    ],
    [targetPos, obstaclePos, proj.perpDistance]
  );

  const boardLines = useMemo(
    () => [
      { from: targetPos, to: pocket.position, color: '#10B981', width: 2.4, arrow: true, label: 'd' },
      { from: targetPos, to: obstaclePos, color: '#3B82F6', width: 2, arrow: true, label: 'v' },
      { from: proj.closestPoint, to: obstaclePos, color: '#EF4444', width: 2, dashed: true, label: `d⊥=${proj.perpDistance.toFixed(3)}` }
    ],
    [targetPos, pocket.position, obstaclePos, proj.closestPoint, proj.perpDistance]
  );

  return (
    <div className="carrom-step-stack">
      <div className="carrom-card">
        <div className="carrom-toolbar-row">
          <div className="carrom-control-group">
            <span className="carrom-toolbar-label">Target Pocket:</span>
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
              setObstaclePos([6, 5]);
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
            onExtraCoinChange={(id, coords) =>
              id === 'C1' ? setTargetPos(coords) : setObstaclePos(coords)
            }
            multiLines={boardLines}
            highlightedPocketIds={[pocket.id]}
          />
        </section>

        <section className="carrom-card">
          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Projection Matrices A = u uᵀ and Q = I − A</div>
            <div className="carrom-calc-math">
              <MathView
                math={`Q = \\begin{bmatrix} ${proj.Q[0][0].toFixed(2)} & ${proj.Q[0][1].toFixed(2)} \\\\ ${proj.Q[1][0].toFixed(2)} & ${proj.Q[1][1].toFixed(2)} \\end{bmatrix}, \\quad v_\\perp = Qv = \\begin{bmatrix} ${proj.vPerp[0].toFixed(3)} \\\\ ${proj.vPerp[1].toFixed(3)} \\end{bmatrix}`}
                displayMode={true}
              />
            </div>
            <div className="carrom-calc-math secondary">
              <MathView
                math={`v_\\parallel = \\begin{bmatrix} ${proj.vParallel[0].toFixed(3)} \\\\ ${proj.vParallel[1].toFixed(3)} \\end{bmatrix}, \\quad d_\\perp = \\|Qv\\|_2 = ${proj.perpDistance.toFixed(3)}`}
                displayMode={true}
              />
            </div>
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Orthogonal Projection Operator Q' : 'Measuring Obstruction Distance'}</span>
            </div>
            <p>
              Drag obstacle C₂({formatBoardNumber(obstaclePos[0], 1)}, {formatBoardNumber(obstaclePos[1], 1)}).
              The perpendicular distance d⊥ = {proj.perpDistance.toFixed(3)} measures how close C₂ is to the line from C₁ to {pocket.id}.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
