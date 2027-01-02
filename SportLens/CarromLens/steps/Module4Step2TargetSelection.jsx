import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Navigation, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import {
  DEFAULT_MULTI_COINS,
  DEFAULT_MULTI_STRIKER,
  computeStrikerTargetDistances,
  formatBoardNumber
} from '../math/carrom';

export default function Module4Step2TargetSelection({ isAdvanced }) {
  const [coins, setCoins] = useState(DEFAULT_MULTI_COINS);
  const [strikerPos, setStrikerPos] = useState(DEFAULT_MULTI_STRIKER);
  const [selectedCoinId, setSelectedCoinId] = useState(null);
  const [showGrid, setShowGrid] = useState(true);

  const analysis = useMemo(
    () => computeStrikerTargetDistances(coins, strikerPos),
    [coins, strikerPos]
  );

  const { displacementMatrix, rows, closestCoinId } = analysis;
  const activeId = selectedCoinId || closestCoinId;

  const handleMoveCoin = (id, coords) => {
    setCoins((prev) => prev.map((c) => (c.id === id ? { ...c, pos: coords } : c)));
  };

  const boardLines = useMemo(
    () =>
      rows.map((r) => ({
        from: strikerPos,
        to: r.pos,
        color: r.id === closestCoinId ? '#10B981' : '#94A3B8',
        width: r.id === activeId ? 2.6 : 1.6,
        dashed: r.id !== activeId,
        arrow: r.id === activeId,
        label: r.distance.toFixed(2)
      })),
    [rows, strikerPos, closestCoinId, activeId]
  );

  const boardCoins = useMemo(
    () => coins.map((c) => ({ ...c, highlight: c.id === activeId })),
    [coins, activeId]
  );

  const dxRow = displacementMatrix[0].map((v) => formatBoardNumber(v, 1)).join(' & ');
  const dyRow = displacementMatrix[1].map((v) => formatBoardNumber(v, 1)).join(' & ');

  return (
    <div className="carrom-step-stack">
      <div className="carrom-card">
        <div className="carrom-toolbar-row">
          <div className="carrom-control-group">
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
              Closest: <strong>{closestCoinId}</strong>
            </span>
            <button
              type="button"
              className="carrom-btn-secondary"
              onClick={() => {
                setCoins(DEFAULT_MULTI_COINS);
                setStrikerPos(DEFAULT_MULTI_STRIKER);
                setSelectedCoinId(null);
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="carrom-two-col">
        <section className="carrom-card carrom-board-card" aria-label="Striker to Coins Board">
          <div className="carrom-card-head compact">
            <div>
              <h3 className="carrom-card-title">
                <Navigation size={16} aria-hidden="true" />
                <span>Striker-to-Coin Displacement &amp; Norms</span>
              </h3>
              <p className="carrom-card-sub">Drag striker or coins to update distances.</p>
            </div>
          </div>

          <CarromBoard
            strikerPos={strikerPos}
            showStriker={true}
            draggableStriker={true}
            onStrikerChange={setStrikerPos}
            showGrid={showGrid}
            hideMainCoin={true}
            extraCoins={boardCoins}
            onExtraCoinChange={handleMoveCoin}
            multiLines={boardLines}
          />
        </section>

        <section className="carrom-card" aria-label="Relative Displacement Matrix">
          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Relative Displacement Matrix D = C − S[1 … 1]</div>
            <div className="carrom-calc-math">
              <MathView math={`D = \\begin{bmatrix} ${dxRow} \\\\ ${dyRow} \\end{bmatrix}`} displayMode={true} />
            </div>
          </div>

          <div className="carrom-pocket-cards-grid">
            {rows.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`carrom-pocket-detail-btn ${r.id === activeId ? 'selected' : ''}`}
                onClick={() => setSelectedCoinId(r.id)}
              >
                <div className="carrom-pocket-detail-head">
                  <span>{r.label}</span>
                  {r.id === closestCoinId && <span className="carrom-mini-tag best">Closest</span>}
                </div>
                <div className="carrom-pocket-detail-meta">
                  <span>d = ||Dᵢ||₂ = <strong>{r.distance.toFixed(2)}</strong></span>
                </div>
              </button>
            ))}
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Closest ≠ Easiest to Pocket' : 'Why Closest Is Not Always Best'}</span>
            </div>
            <p>
              Even though <strong>{closestCoinId}</strong> is closest to the striker, it might face an
              awkward pocket angle or an obstacle. Next, we compute distances from every coin to all four pockets!
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
