import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Plus, Trash2, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import {
  DEFAULT_MULTI_COINS,
  DEFAULT_MULTI_STRIKER,
  buildPositionMatrix,
  formatBoardNumber
} from '../math/carrom';

export default function Module4Step1PositionMatrix({ isAdvanced }) {
  const [coins, setCoins] = useState(DEFAULT_MULTI_COINS);
  const [strikerPos, setStrikerPos] = useState(DEFAULT_MULTI_STRIKER);
  const [showGrid, setShowGrid] = useState(true);

  const posMatrix = useMemo(() => buildPositionMatrix(coins), [coins]);

  const handleMoveCoin = (id, coords) => {
    setCoins((prev) => prev.map((c) => (c.id === id ? { ...c, pos: coords } : c)));
  };

  const handleAddCoin = () => {
    if (coins.length >= 8) return;
    const nextIdx = coins.length + 1;
    const candidate = [
      Math.min(9, 1.5 + ((nextIdx * 2) % 8)),
      Math.min(9, 2 + ((nextIdx * 1.5) % 7))
    ];
    setCoins((prev) => [
      ...prev,
      { id: `C${nextIdx}`, label: `C${nextIdx}`, pos: candidate, radius: 0.4 }
    ]);
  };

  const handleRemoveCoin = () => {
    if (coins.length <= 1) return;
    setCoins((prev) => prev.slice(0, -1));
  };

  const handleReset = () => {
    setCoins(DEFAULT_MULTI_COINS);
    setStrikerPos(DEFAULT_MULTI_STRIKER);
  };

  const xRow = posMatrix[0].map((v) => formatBoardNumber(v, 1)).join(' & ');
  const yRow = posMatrix[1].map((v) => formatBoardNumber(v, 1)).join(' & ');

  return (
    <div className="carrom-step-stack">
      <div className="carrom-card">
        <div className="carrom-toolbar-row">
          <div className="carrom-control-group">
            <button type="button" className="carrom-btn-primary" onClick={handleAddCoin} disabled={coins.length >= 8}>
              <Plus size={14} aria-hidden="true" />
              <span>Add Coin</span>
            </button>
            <button type="button" className="carrom-btn-secondary" onClick={handleRemoveCoin} disabled={coins.length <= 1}>
              <Trash2 size={14} aria-hidden="true" />
              <span>Remove Last</span>
            </button>
            <button
              type="button"
              className={`carrom-toggle-btn ${showGrid ? 'active' : ''}`}
              onClick={() => setShowGrid((prev) => !prev)}
              aria-pressed={showGrid}
            >
              <Grid size={14} aria-hidden="true" />
              <span>{showGrid ? 'Hide Grid' : 'Show Grid'}</span>
            </button>
          </div>

          <div className="carrom-action-cluster">
            <span className="carrom-step-counter-pill">
              Matrix: <strong>2 × {coins.length}</strong>
            </span>
            <button type="button" className="carrom-btn-secondary" onClick={handleReset}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="carrom-two-col">
        <section className="carrom-card carrom-board-card" aria-label="Multiple Coins Board">
          <div className="carrom-card-head compact">
            <div>
              <h3 className="carrom-card-title">Multi-Coin 10 × 10 Board</h3>
              <p className="carrom-card-sub">
                Drag any coin (<code>C₁..Cₙ</code>) or the striker (<code>S</code>) to update the matrix.
              </p>
            </div>
          </div>

          <CarromBoard
            strikerPos={strikerPos}
            showStriker={true}
            draggableStriker={true}
            onStrikerChange={setStrikerPos}
            showGrid={showGrid}
            hideMainCoin={true}
            extraCoins={coins}
            onExtraCoinChange={handleMoveCoin}
          />
        </section>

        <section className="carrom-card" aria-label="2xN Position Matrix">
          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Position Matrix C (2 × {coins.length})</div>
            <div className="carrom-calc-math">
              <MathView
                math={`C = \\begin{bmatrix} ${xRow} \\\\ ${yRow} \\end{bmatrix}`}
                displayMode={true}
              />
            </div>
          </div>

          <div className="carrom-pocket-cards-grid">
            {coins.map((c) => (
              <div key={c.id} className="carrom-pocket-detail-btn static">
                <div className="carrom-pocket-detail-head">
                  <span>{c.label}</span>
                  <span className="carrom-mini-tag best">
                    [{formatBoardNumber(c.pos[0], 1)}, {formatBoardNumber(c.pos[1], 1)}]
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Matrix Representation in ℝ²ˣⁿ' : 'Why Use a Position Matrix?'}</span>
            </div>
            <p>
              {isAdvanced
                ? 'Stacking n column vectors into C ∈ ℝ^{2×n} lets us compute displacements, norms, and projections for all coins in one vectorized operation.'
                : 'Instead of tracking each coin separately, each column stores one coin’s (x, y) coordinates so we can analyze the whole board at once.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
