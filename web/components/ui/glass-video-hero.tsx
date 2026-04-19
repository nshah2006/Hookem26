'use client';

import Image from 'next/image';
import Link from 'next/link';
import { liveMarkets, statusColor } from '@/lib/markets';
import { liveActivity } from '@/lib/activity';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4';

export function HeroSection() {
  const hotMarket = liveMarkets.find((market) => market.featured)!;
  const signalMarket = liveMarkets.find((market) => market.status === 'disputed')!;

  return (
    <section className="hero-section hero-full">
      <video autoPlay loop muted playsInline className="hero-video">
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      <div className="hero-video-overlay" />

      <Image
        src="/bgshape.png"
        alt=""
        width={900}
        height={900}
        className="hero-shape"
        priority
      />
      <div className="shape-glow" />

      <nav className="home-nav" style={{ position: 'relative', zIndex: 20 }}>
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
        <div className="home-nav-links">
          <a href="#" className="home-nav-link">
            Markets
          </a>
          <a href="#" className="home-nav-link">
            Leaderboard
          </a>
          <a href="#" className="home-nav-link">
            About
          </a>
          <a href="#" className="home-nav-link">
            Pricing
          </a>
        </div>
        <div className="home-nav-actions">
          <button className="home-btn-ghost">Login</button>
          <Link href="/dashboard" className="home-btn-filled">
            Try Free
          </Link>
        </div>
      </nav>

      <div className="home-hero" style={{ position: 'relative', zIndex: 10 }}>
        <div className="home-content">
          <div className="home-pill">
            <span className="home-pill-dot" />
            Live markets | 10k+ tribes
          </div>

          <h1 className="home-heading">
            <span className="home-heading-italic">Predict</span> the Next
            <br />
            <span className="home-heading-bold">Viral Reel.</span>
            <br />
            <span className="home-heading-bold">Before It Breaks.</span>
          </h1>

          <p className="home-sub">
            Trade reel virality before the crowd catches up, from creator drops
            and SportsTok clips to apology loops and leaked-snippet surges.
          </p>

          <div className="home-cta-row">
            <Link href="/dashboard" className="home-cta-btn">
              Enter Markets -&gt;
            </Link>
            <span className="home-cta-note">No deposit required to explore</span>
          </div>

          <div className="home-stats-row">
            <div className="home-stat">
              <div className="home-stat-val">1.3M</div>
              <div className="home-stat-lbl">$STAKE Daily Volume</div>
            </div>
            <div className="home-stat-divider" />
            <div className="home-stat">
              <div className="home-stat-val">10+</div>
              <div className="home-stat-lbl">Live Markets</div>
            </div>
            <div className="home-stat-divider" />
            <div className="home-stat">
              <div className="home-stat-val">68%</div>
              <div className="home-stat-lbl">Avg Win Rate</div>
            </div>
          </div>
        </div>

        <div className="home-visual">
          <div className="hcard hcard-market">
            <div className="hcard-row">
              <span className="hcard-thumb">{hotMarket.thumbnail}</span>
              <span className="hcard-cat">{hotMarket.category}</span>
              <span className="hcard-status" style={{ color: statusColor[hotMarket.status] }}>
                {hotMarket.status}
              </span>
            </div>
            <div className="hcard-title">{hotMarket.title}</div>
            <div className="hcard-odds-row">
              <div className="hcard-odd yes">YES {hotMarket.yes}%</div>
              <div className="hcard-odd no">NO {100 - hotMarket.yes}%</div>
            </div>
            <div className="hcard-vol">{hotMarket.tribeSignal}</div>
          </div>

          <div className="hcard hcard-activity">
            <div className="hcard-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="live-dot" />
              Live Activity
            </div>
            {liveActivity.slice(0, 3).map((activity) => (
              <div key={activity.id} className="hcard-act-row">
                <span className="hcard-avatar">{activity.avatar}</span>
                <span className="hcard-act-user">{activity.user}</span>
                <span className={`hcard-act-side ${activity.side.toLowerCase()}`}>
                  {activity.side}
                </span>
                <span className="hcard-act-amt">{activity.amount} $STAKE</span>
                <span className="hcard-act-ago">{activity.ago}</span>
              </div>
            ))}
          </div>

          <div className="hcard hcard-chaos">
            <div className="hcard-chaos-label">TRIBE SPLIT</div>
            <div className="hcard-chaos-title">{signalMarket.title}</div>
            <div className="hcard-chaos-pct" style={{ color: statusColor.disputed }}>
              {signalMarket.yes}% YES
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
