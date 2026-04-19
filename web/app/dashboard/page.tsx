import Image from 'next/image';
import dynamic from 'next/dynamic';
import { liveMarkets, statusColor, fmtVol, hotMarkets } from '@/lib/markets';
import { liveActivity } from '@/lib/activity';
import { marketHistories, sparkPath } from '@/lib/charts';

const BrainStage = dynamic(() => import('@/components/BrainStage'), { ssr: false });

export default function Dashboard() {
  const hot = hotMarkets(liveMarkets);
  const tribeScores = [
    { label: 'ATTENTION', value: '0.82', x: '12%', y: '18%' },
    { label: 'AROUSAL', value: '0.64', x: '71%', y: '24%' },
    { label: 'NOVELTY', value: '0.71', x: '18%', y: '70%' },
    { label: 'RETENTION', value: '0.43', x: '68%', y: '76%' },
  ];

  return (
    <div className="shell">
      <nav className="nav">
        <div className="brand">
          <Image
            src="/earlybird_logo1.png"
            alt="Earlybird"
            width={140}
            height={35}
            className="nav-logo"
            priority
          />
        </div>
        <div className="nav-tabs">
          <button className="nav-tab active">Markets</button>
          <button className="nav-tab">My Bets</button>
          <button className="nav-tab">Leaderboard</button>
        </div>
        <div className="nav-right">
          <div className="wallet-info">
            <div className="wallet-label">SOL</div>
            <div className="wallet-balance">{'\u25CE 4.20'}</div>
          </div>
          <button className="btn-primary">+ Deposit</button>
        </div>
      </nav>

      <div className="body">
        <aside className="left-panel">
          <div className="panel-header">
            <div className="section-label">Tribe Pulse</div>
            <div className="sentiment-card">
              <div className="sentiment-row">
                <span className="sentiment-title">Feed Temperature</span>
                <span className="sentiment-badge yes">HEATING UP</span>
              </div>
              <div className="alloc-bar">
                <div className="alloc-fill" style={{ width: '62%' }} />
              </div>
              <div className="alloc-legend">
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: 'var(--primary)' }} />
                  YES 62%
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: 'var(--muted-2)' }} />
                  NO 38%
                </div>
              </div>
            </div>
          </div>

          <div className="market-list">
            {liveMarkets.map((market) => (
              <div key={market.id} className="market-card">
                <div className="market-head">
                  <span className="thumb">{market.thumbnail}</span>
                  <div className="meta">
                    <span className="cat">{market.category}</span>
                    <span className="status" style={{ color: statusColor[market.status] }}>
                      {market.status}
                    </span>
                  </div>
                </div>
                <div className="title">{market.title}</div>
                <div className="market-tribe">{market.tribeSignal}</div>
                <div className="odds">
                  <div className="odd yes">
                    <span className="side">YES</span>
                    <span className="pct">{market.yes}%</span>
                  </div>
                  <div className="odd no">
                    <span className="side">NO</span>
                    <span className="pct">{100 - market.yes}%</span>
                  </div>
                </div>
                <div className="bar">
                  <div className="bar-fill" style={{ width: `${market.yes}%` }} />
                </div>
                <div className="foot">{fmtVol(market.volume)} $STAKE vol</div>
              </div>
            ))}
          </div>

          <div className="activity-section">
            <div className="activity-header">
              <div className="section-label">Live Activity</div>
            </div>
            <div className="activity-list">
              {liveActivity.map((activity) => (
                <div key={activity.id} className="activity-row">
                  <div className="activity-avatar">{activity.avatar}</div>
                  <div className="activity-body">
                    <div className="activity-line">
                      <span className="activity-user">{activity.user}</span>
                      <span className={`activity-side ${activity.side.toLowerCase()}`}>
                        {activity.side}
                      </span>
                      <span className="activity-amount">{activity.amount} $STAKE</span>
                      <span className="activity-sep">|</span>
                      <span className="activity-market">{activity.marketTitle}</span>
                    </div>
                  </div>
                  <span className="activity-ago">{activity.ago}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="center-panel">
          <div className="stage">
            <div className="stage-overlay" />
            <div className="stage-header">
              <div>
                <div className="stage-title-row">
                  <div className="stage-label">TRIBE SCORING MONITOR</div>
                  <div className="stage-live">
                    <span className="stage-live-dot" />
                    LIVE
                  </div>
                </div>
                <div className="stage-subtitle">Reading: @novaRiot reel | 0:23</div>
              </div>
            </div>
            <div className="brain-container">
              <BrainStage />
            </div>
            <div className="brain-metrics">
              {tribeScores.map((score) => (
                <div
                  key={score.label}
                  className="brain-metric"
                  style={{ left: score.x, top: score.y }}
                >
                  <div className="brain-metric-label">{score.label}</div>
                  <div className="brain-metric-value">{score.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="charts-area">
            <div className="charts-header">
              <div>
                <div className="charts-title">Market Sparklines</div>
                <div className="charts-sub">48h rolling window</div>
              </div>
            </div>
            <div className="chart-list">
              {marketHistories.map((history) => {
                const { pts, areaPts } = sparkPath(history.history);
                const positive = history.delta >= 0;
                const color = positive ? 'var(--accent)' : 'var(--muted-2)';

                return (
                  <div key={history.id} className="chart-card">
                    <div className="chart-head">
                      <div className="chart-title-wrap">
                        <div className="chart-cat">{history.category}</div>
                        <div className="chart-title-text">{history.title}</div>
                      </div>
                      <div className="chart-stat">
                        <div className="chart-pct" style={{ color }}>
                          {history.current}%
                        </div>
                        <div className="chart-delta" style={{ color }}>
                          {positive ? '+' : ''}
                          {history.delta}%
                        </div>
                      </div>
                    </div>
                    <svg className="spark" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={`g-${history.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="0%"
                            stopColor={positive ? '#F4CF59' : '#8E99AD'}
                            stopOpacity="0.35"
                          />
                          <stop
                            offset="100%"
                            stopColor={positive ? '#F4CF59' : '#8E99AD'}
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <polygon points={areaPts} fill={`url(#g-${history.id})`} />
                      <polyline
                        points={pts}
                        fill="none"
                        stroke={positive ? '#F4CF59' : '#8E99AD'}
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                );
              })}
            </div>
          </div>
        </main>

        <aside className="right-panel">
          <div className="right-section">
            <div className="stat-label">Total Volume</div>
            <div className="stat-big volume">{fmtVol(1_342_900)}</div>
            <div className="stat-note">$STAKE traded across live reels</div>
            <div className="stat-rows">
              <div className="stat-row">
                <span className="stat-row-label">24h P&amp;L</span>
                <span className="stat-row-value positive">+284 $STAKE</span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Open Bets</span>
                <span className="stat-row-value cyan">7</span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Win Rate</span>
                <span className="stat-row-value positive">68%</span>
              </div>
            </div>
          </div>

          <div className="right-section">
            <div className="right-title">Hot Right Now</div>
            <div className="hot-markets">
              {hot.map((market) => (
                <div key={market.id} className="hot-market-block">
                  <div className="hot-market-head">
                    <span className="hot-market-name">
                      {market.thumbnail} {market.category}
                    </span>
                    <span
                      className="hot-market-badge"
                      style={{
                        color: statusColor[market.status],
                        background: `${statusColor[market.status]}22`,
                      }}
                    >
                      {market.status}
                    </span>
                  </div>
                  <div className="hot-market-title">{market.title}</div>
                  <div className="hot-market-tribe">{market.tribeSignal}</div>
                  <div className="hot-odds">
                    <div className="hot-odd yes">
                      <span className="hot-odd-side">YES</span>
                      <span className="hot-odd-value">{market.yes}%</span>
                    </div>
                    <div className="hot-odd no">
                      <span className="hot-odd-side">NO</span>
                      <span className="hot-odd-value">{100 - market.yes}%</span>
                    </div>
                  </div>
                  <div className="hot-volume">{fmtVol(market.volume)} $STAKE traded</div>
                </div>
              ))}
            </div>
          </div>

          <div className="right-section">
            <div className="right-title">Top Traders</div>
            {[
              { rank: 1, name: 'doomoracle', pnl: '+4,820 $STAKE', wr: '74%' },
              { rank: 2, name: 'coinwitch', pnl: '+3,210 $STAKE', wr: '71%' },
              { rank: 3, name: 'dramaalpha', pnl: '+2,940 $STAKE', wr: '69%' },
              { rank: 4, name: 'memebanker', pnl: '+1,880 $STAKE', wr: '65%' },
              { rank: 5, name: 'streamseer', pnl: '+1,220 $STAKE', wr: '62%' },
            ].map((trader) => (
              <div key={trader.rank} className="lb-row">
                <span className="lb-rank">#{trader.rank}</span>
                <span className="lb-name">{trader.name}</span>
                <span className="lb-pnl">{trader.pnl}</span>
                <span className="lb-wr">{trader.wr}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
