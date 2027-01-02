import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Sparkles, AlertTriangle, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import {
  CARROM_POCKETS,
  DEFAULT_MULTI_COINS,
  DEFAULT_MULTI_STRIKER,
  computeBestShotMatrix
} from '../math/carrom';

export default function Module4Step7BestShot({ isAdvanced }) {
  const [coins, setCoins] = useState(DEFAULT_MULTI_COINS);
  const [strikerPos, setStrikerPos] = useState(DEFAULT_MULTI_STRIKER);
  const [weights, setWeights] = useState({ wSC: 0.25, wCP: 0.25, wAlign: 0.3, wObs: 0.2 });
  const [showGrid, setShowGrid] = useState(true);

  const result = useMemo(
    () => computeBestShotMatrix(coins, strikerPos, weights),
    [coins, strikerPos, weights]
  );

  const { rows, bestShot, hasFeasibleShot } = result;

  const boardLines = useMemo(() => {
    if (!bestShot) return [];
    return [
      { from: strikerPos, to: bestShot.coinPos, color: '#3B82F6', width: 2.8, arrow: true, label: `S→${bestShot.coinLabel}` },
      { from: bestShot.coinPos, to: bestShot.pocketPos, color: '#10B981', width: 2.8, arrow: true, label: `${bestShot.coinLabel}→${bestShot.pocketId}` }
    ];
  }, [bestShot, strikerPos]);

  const boardCoins = useMemo(
    () =>
      coins.map((c) => ({
        ...c,
        highlight: bestShot && c.id === bestShot.coinId
      })),
    [coins, bestShot]
  );

  return (
    <div className="carrom-step-stack">
      <div className="carrom-card">
        <div className="carrom-toolbar-row">
          <div className="carrom-control-group">
            <button
              type="button"
              className={`carrom-toggle-btn ${showGrid ? 'active' : ''}`}
              onClick={() => setShowGrid((prev) => !prev)}
            >
              <Grid size={14} aria-hidden="true" />
              <span>{showGrid ? 'Hide Grid' : 'Show Grid'}</span>
            </button>
          </div>
          <div className="carrom-action-cluster">
            <span className="carrom-step-counter-pill">
              Best Shot:{' '}
              <strong>{bestShot ? `${bestShot.coinLabel} → ${bestShot.pocketId}` : 'None Feasible'}</strong>
            </span>
            <button
              type="button"
              className="carrom-btn-secondary"
              onClick={() => {
                setCoins(DEFAULT_MULTI_COINS);
                setStrikerPos(DEFAULT_MULTI_STRIKER);
                setWeights({ wSC: 0.25, wCP: 0.25, wAlign: 0.3, wObs: 0.2 });
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="carrom-two-col">
        <section className="carrom-card carrom-board-card">
          <CarromBoard
            strikerPos={strikerPos}
            showStriker={true}
            draggableStriker={true}
            onStrikerChange={setStrikerPos}
            showGrid={showGrid}
            hideMainCoin={true}
            extraCoins={boardCoins}
            onExtraCoinChange={(id, coords) =>
              setCoins((prev) => prev.map((c) => (c.id === id ? { ...c, pos: coords } : c)))
            }
            multiLines={boardLines}
            highlightedPocketIds={bestShot ? [bestShot.pocketId] : []}
          />
        </section>

        <section className="carrom-card">
          <div className="carrom-sliders-card">
            <div className="carrom-custom-vec-row">
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s7-wsc" className="control-slider-label">Striker→Coin Weight</label>
                  <span className="control-slider-meta">{weights.wSC.toFixed(2)}</span>
                </div>
                <input id="m4s7-wsc" type="range" min={0} max={1} step={0.05} value={weights.wSC} onChange={(e) => setWeights((w) => ({ ...w, wSC: Number(e.target.value) }))} className="glass-slider carrom-range-slider" />
              </div>
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s7-wcp" className="control-slider-label">Coin→Pocket Weight</label>
                  <span className="control-slider-meta">{weights.wCP.toFixed(2)}</span>
                </div>
                <input id="m4s7-wcp" type="range" min={0} max={1} step={0.05} value={weights.wCP} onChange={(e) => setWeights((w) => ({ ...w, wCP: Number(e.target.value) }))} className="glass-slider carrom-range-slider" />
              </div>
            </div>
            <div className="carrom-custom-vec-row">
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s7-wal" className="control-slider-label">Alignment Weight</label>
                  <span className="control-slider-meta">{weights.wAlign.toFixed(2)}</span>
                </div>
                <input id="m4s7-wal" type="range" min={0} max={1} step={0.05} value={weights.wAlign} onChange={(e) => setWeights((w) => ({ ...w, wAlign: Number(e.target.value) }))} className="glass-slider carrom-range-slider" />
              </div>
              <div className="control-slider-block">
                <div className="control-slider-header">
                  <label htmlFor="m4s7-wob" className="control-slider-label">Obstruction Weight</label>
                  <span className="control-slider-meta">{weights.wObs.toFixed(2)}</span>
                </div>
                <input id="m4s7-wob" type="range" min={0} max={1} step={0.05} value={weights.wObs} onChange={(e) => setWeights((w) => ({ ...w, wObs: Number(e.target.value) }))} className="glass-slider carrom-range-slider" />
              </div>
            </div>
          </div>

          {hasFeasibleShot ? (
            <div className="carrom-best-banner" role="status">
              <Sparkles size={16} aria-hidden="true" />
              <div>
                <strong>Recommended Shot: {bestShot.coinLabel} → {bestShot.pocketId}</strong> (Score{' '}
                <strong>{bestShot.score.toFixed(3)}</strong>) — d(S,C)={bestShot.dSC.toFixed(2)}, d(C,P)=
                {bestShot.dCP.toFixed(2)}, alignment={bestShot.alignment.toFixed(3)}, unobstructed.
              </div>
            </div>
          ) : (
            <div className="carrom-best-banner miss" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <div>
                <strong>No Feasible Shot Found:</strong> Every coin-pocket path is currently obstructed.
              </div>
            </div>
          )}

          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Final Scoring Matrix M (argmaxᵢ,ⱼ Mᵢⱼ)</div>
            <div className="carrom-matrix-table-wrap">
              <table className="carrom-matrix-table">
                <thead>
                  <tr>
                    <th>Coin</th>
                    {CARROM_POCKETS.map((p) => (
                      <th key={p.id}>{p.id}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={row.coinId}>
                      <td className="row-hdr">{row.coinLabel}</td>
                      {row.cells.map((cell, j) => {
                        const isBest = bestShot && bestShot.coinIndex === i && bestShot.pocketIndex === j;
                        return (
                          <td
                            key={j}
                            className={`heat-cell ${isBest ? 'nearest-cell' : ''}`}
                            style={{
                              backgroundColor: cell.isObstructed
                                ? 'rgba(239, 68, 68, 0.14)'
                                : `rgba(16, 185, 129, ${(0.1 + cell.score * 0.45).toFixed(2)})`
                            }}
                          >
                            {cell.isObstructed ? 'Blocked' : cell.score.toFixed(3)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Multi-Criteria Optimization' : 'How the Best Shot Is Chosen'}</span>
            </div>
            <p>
              All four criteria—striker-to-coin distance, coin-to-pocket distance, dot-product alignment,
              and obstruction clearance—are normalized to [0, 1] and combined using your weights.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
