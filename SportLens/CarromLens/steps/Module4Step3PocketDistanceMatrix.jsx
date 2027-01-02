import React, { useState, useMemo } from 'react';
import { Grid, RotateCcw, Info } from 'lucide-react';
import CarromBoard from '../components/CarromBoard';
import { MathView } from '../../../shared/ui/MathView';
import {
  CARROM_POCKETS,
  DEFAULT_MULTI_COINS,
  computeCoinPocketDistanceMatrix
} from '../math/carrom';

export default function Module4Step3PocketDistanceMatrix({ isAdvanced }) {
  const [coins, setCoins] = useState(DEFAULT_MULTI_COINS);
  const [selectedCoinId, setSelectedCoinId] = useState('C1');
  const [showGrid, setShowGrid] = useState(true);

  const { matrix, minVal, maxVal } = useMemo(
    () => computeCoinPocketDistanceMatrix(coins),
    [coins]
  );

  const handleMoveCoin = (id, coords) => {
    setCoins((prev) => prev.map((c) => (c.id === id ? { ...c, pos: coords } : c)));
  };

  const selectedCoin = coins.find((c) => c.id === selectedCoinId) || coins[0];
  const boardLines = useMemo(
    () =>
      selectedCoin
        ? CARROM_POCKETS.map((p) => ({
            from: selectedCoin.pos,
            to: p.position,
            color: '#10B981',
            width: 1.8,
            dashed: true
          }))
        : [],
    [selectedCoin]
  );

  const cellIntensity = (val) => {
    const span = maxVal - minVal || 1;
    const t = 1 - (val - minVal) / span; // shorter distance -> higher intensity
    return 0.12 + t * 0.45;
  };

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
            <button type="button" className="carrom-btn-secondary" onClick={() => setCoins(DEFAULT_MULTI_COINS)}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      <div className="carrom-two-col">
        <section className="carrom-card carrom-board-card" aria-label="Coin-Pocket Distances Board">
          <div className="carrom-card-head compact">
            <div>
              <h3 className="carrom-card-title">Coin-to-Pocket Pairwise Distances</h3>
              <p className="carrom-card-sub">
                Select a row below or drag coins to inspect <MathView math={'M_{ij} = \\|P_j - C_i\\|_2'} />.
              </p>
            </div>
          </div>

          <CarromBoard
            showStriker={false}
            showGrid={showGrid}
            hideMainCoin={true}
            extraCoins={coins.map((c) => ({ ...c, highlight: c.id === selectedCoinId }))}
            onExtraCoinChange={handleMoveCoin}
            multiLines={boardLines}
          />
        </section>

        <section className="carrom-card" aria-label="Coin-Pocket Distance Matrix Heatmap">
          <div className="carrom-calc-card">
            <div className="carrom-calc-title">Coin–Pocket Distance Matrix (n × 4)</div>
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
                  {matrix.map((row) => (
                    <tr
                      key={row.coinId}
                      className={row.coinId === selectedCoinId ? 'selected-row' : ''}
                      onClick={() => setSelectedCoinId(row.coinId)}
                    >
                      <td className="row-hdr">{row.coinLabel}</td>
                      {row.distances.map((dist, j) => (
                        <td
                          key={j}
                          className={`heat-cell ${j === row.nearestPocketIndex ? 'nearest-cell' : ''}`}
                          style={{ backgroundColor: `rgba(16, 185, 129, ${cellIntensity(dist).toFixed(2)})` }}
                        >
                          {dist.toFixed(2)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="carrom-card-sub" style={{ marginTop: '0.45rem' }}>
              Darker green cells represent shorter coin-to-pocket distances.
            </p>
          </div>

          <div className="carrom-explain-box">
            <div className="carrom-explain-head">
              <Info size={15} aria-hidden="true" />
              <span>{isAdvanced ? 'Pairwise Distance Matrix' : 'Reading the Distance Matrix'}</span>
            </div>
            <p>
              Each row corresponds to a coin and each column to a pocket (P1–P4). Highlighted cells show
              the nearest pocket for each coin.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
