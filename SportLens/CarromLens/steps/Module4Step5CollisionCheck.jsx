import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import { CARROM_POCKETS, checkCoinCollision, formatBoardNumber } from '../math/carrom';

export default function Module4Step5CollisionCheck({ isAdvanced }) {
  const [targetPos, setTargetPos] = useState([2, 2]);
  const [obstaclePos, setObstaclePos] = useState([6, 5]);
  const [r1, setR1] = useState(0.4);
  const [r2, setR2] = useState(0.4);
  const [pocketId, setPocketId] = useState('P2');
  const [showGrid, setShowGrid] = useState(true);

  const pocket = CARROM_POCKETS.find((p) => p.id === pocketId) || CARROM_POCKETS[1];
  const collision = useMemo(
    () => checkCoinCollision(targetPos, pocket.position, obstaclePos, r1, r2),
    [targetPos, pocket.position, obstaclePos, r1, r2]
  );

  const boardCoins = useMemo(
    () => [
      { id: 'C1', label: 'C1', pos: targetPos, radius: r1, highlight: true },
      { id: 'C2', label: 'C2', pos: obstaclePos, radius: r2, obstructed: collision.isObstructed }
    ],
    [targetPos, obstaclePos, r1, r2, collision.isObstructed]
  );

  const boardLines = useMemo(
    () => [
      {
        from: targetPos,
        to: pocket.position,
        color: collision.isObstructed ? '#EF4444' : '#10B981',
        width: 2.8,
        arrow: true
      },
      {
        from: collision.closestPoint,
        to: obstaclePos,
        color: '#F59E0B',
        width: 2,
        dashed: true,
        label: `d⊥=${collision.perpDistance.toFixed(3)}`
      }
    ],
    [targetPos, pocket.position, obstaclePos, collision]
  );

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
              setObstaclePos([6, 5]);
              setR1(0.4);
              setR2(0.4);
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
          <div className="carrom-sliders-card">
            <div className="carrom-custom-vec-row">
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s5-r1" className="control-slider-label">Target Radius r₁</label>
                  <span className="control-slider-meta">{r1.toFixed(2)}</span>
                </div>
                <input id="m4s5-r1" type="range" min={0.2} max={1.0} step={0.05} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="glass-slider carrom-range-slider" />
              </div>
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s5-r2" className="control-slider-label">Obstacle Radius r₂</label>
                  <span className="control-slider-meta">{r2.toFixed(2)}</span>
                </div>
                <input id="m4s5-r2" type="range" min={0.2} max={1.0} step={0.05} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="glass-slider carrom-range-slider" />
              </div>
            </div>
            <div className="carrom-custom-vec-row">
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s5-ox" className="control-slider-label">Obstacle x</label>
                  <span className="control-slider-meta">{formatBoardNumber(obstaclePos[0], 1)}</span>
                </div>
                <input id="m4s5-ox" type="range" min={0} max={10} step={0.5} value={obstaclePos[0]} onChange={(e) => setObstaclePos([Number(e.target.value), obstaclePos[1]])} className="glass-slider carrom-range-slider" />
              </div>
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s5-oy" className="control-slider-label">Obstacle y</label>
                  <span className="control-slider-meta">{formatBoardNumber(obstaclePos[1], 1)}</span>
                </div>
                <input id="m4s5-oy" type="range" min={0} max={10} step={0.5} value={obstaclePos[1]} onChange={(e) => setObstaclePos([obstaclePos[0], Number(e.target.value)])} className="glass-slider carrom-range-slider" />
              </div>
            </div>
          </div>

          <div className={`carrom-best-banner ${collision.isObstructed ? 'miss' : ''}`} role="status">
            {collision.isObstructed ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
            <div>
              <strong>{collision.isObstructed ? 'Collision / Path Obstructed!' : 'Clear Path'}</strong> —{' '}
              <MathView math={`d_\\perp = ${collision.perpDistance.toFixed(3)}`} /> vs{' '}
              <MathView math={`r_1 + r_2 = ${collision.minSeparation.toFixed(2)}`} />, forward parameter{' '}
              <MathView math={`t = ${collision.tProj.toFixed(2)}`} /> (segment{' '}
              <code>0 &lt; t &lt; {collision.segmentLength.toFixed(2)}</code>).
            </div>
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Finite Segment & Radii Condition' : 'When Do Coins Collide?'}</span>
            </div>
            <p>
              A collision occurs only if <strong>both</strong> the perpendicular gap satisfies{' '}
              <code>d⊥ &lt; r₁ + r₂</code> AND the obstacle projects strictly between C₁ and P (<code>0 &lt; v·u &lt; ||d||₂</code>).
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
