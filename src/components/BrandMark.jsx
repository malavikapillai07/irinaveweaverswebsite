/**
 * IRINAV WEAVERS — OFFICIAL BRAND MARK (2026 BRAND GUIDELINES)
 * Flowing calligraphic "iw" symbol (like a thread moving across the loom)
 * paired with the wide-tracked "IRiNAV WEAVERS" wordmark with dotted lowercase i.
 *
 * Allowed colour pairings (Brand Guidelines p. 13 & p. 15):
 * - Primary (light=false): Irinav Maroon (#75191A) on Loom Cream / White
 * - Reverse (light=true):  Loom Cream (#F6EFDA) on Irinav Maroon / Charcoal / Kannur Teal
 */
export default function BrandMark({ light = false, compact = false, stacked = false }) {
  const fill = light ? '#F6EFDA' : '#75191A';

  if (stacked) {
    return (
      <div
        className={`brand-lockup brand-lockup-stacked ${light ? 'is-light' : ''}`}
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.55rem',
        }}
      >
        <IwSymbol fill={fill} width={compact ? 58 : 74} />
        <Wordmark fill={fill} fontSize={compact ? '0.68rem' : '0.78rem'} />
      </div>
    );
  }

  return (
    <div
      className={`brand-lockup ${light ? 'is-light' : ''}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: compact ? '0.26rem' : '0.38rem',
      }}
    >
      <IwSymbol fill={fill} width={compact ? 52 : 68} />
      <Wordmark fill={fill} fontSize={compact ? '0.6rem' : '0.72rem'} />
    </div>
  );
}

function IwSymbol({ fill, width }) {
  const height = Math.round(width * 0.44);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Circular dot of the lowercase i */}
      <circle cx="19.5" cy="18.5" r="14.5" fill={fill} />
      {/* Flowing i stem curving into continuous ribbon w */}
      <path
        d="M11.5 39.5C17.5 39.5 24 38.2 30.2 35.4C35.2 47.4 40.5 57.5 47.2 61.8C51.6 64.6 55.6 63.4 58.8 59.5C60.8 57.1 62 54.4 62.6 51.8C60.1 45.2 55.2 31.8 49.6 22.8C54.6 21.8 63.4 21.8 70.6 23.2C77.5 35.6 83.2 51.8 90.8 58.6C94.8 62.2 98.8 62.5 102.5 59.2C104.2 57.7 105.4 55.8 106.2 53.6C102.6 45.8 96.8 31.5 91.2 22.8C97.2 21.8 105.8 21.8 113.2 23.2C120.2 35.2 126.4 51.5 134.5 58.4C139.2 62.4 144.8 62.5 149.4 56.2C156.2 46.8 163.2 31.4 168.4 19.6L175.8 19.6C169.8 34.4 162.4 51.5 154.2 62.2C146.5 72.2 135.2 74.6 123.5 70.2C116.8 67.6 111.5 63.2 108 58.5C102.2 67.6 92.2 73.2 80.5 71.5C72.8 70.4 66.8 65.8 63.2 60.2C57.6 68.4 47.8 73.5 36.2 71.8C23.5 69.8 16.5 57.4 11.5 39.5Z"
        fill={fill}
      />
    </svg>
  );
}

function Wordmark({ fill, fontSize }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'var(--font-sans)',
        fontSize,
        fontWeight: 600,
        letterSpacing: '0.26em',
        color: fill,
        textTransform: 'uppercase',
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      <span>IR</span>
      <span
        style={{
          position: 'relative',
          display: 'inline-block',
          textTransform: 'none',
          fontWeight: 700,
        }}
      >
        i
      </span>
      <span>NAV&nbsp;WEAVERS</span>
    </span>
  );
}
