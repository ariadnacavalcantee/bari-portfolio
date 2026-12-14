export default function Asterisk({ size = 24, color = '#C8FF2E', style, className }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={style} className={className}>
      {[0, 60, 120].map(a => <rect key={a} x="9" y="1" width="6" height="22" rx="3" style={{ fill: color }} transform={`rotate(${a} 12 12)`} />)}
    </svg>
  )
}
export function Wordmark({ color = '#F4F6FF', dot = '#C8FF2E', size = 28 }) {
  return (
    <span className="wordmark" style={{ color, fontSize: size }}>
      bar<span className="wm-i">ı<Asterisk size="0.3em" color={dot} style={{ position: 'absolute', left: '50%', top: '0.02em', width: '0.3em', height: '0.3em', transform: 'translateX(-46%)' }} /></span>
    </span>
  )
}
