import { useEffect, useState } from 'react';

// The first service of the new year. The website shows the same countdown: keep `countdown` in
// web/src/lib/church.ts in step with this.
const startsAt = '2027-01-10T10:00:00+02:00';
const target = new Date(startsAt).getTime();

const secondsLeft = () => Math.ceil((target - Date.now()) / 1000);

/** Counts down to the first service back after the festive season, then disappears. */
export function Countdown() {
  const [left, setLeft] = useState(secondsLeft);
  const ended = left <= 0;

  useEffect(() => {
    if (ended) return;
    const timer = setInterval(() => setLeft(secondsLeft()), 1000);
    return () => clearInterval(timer);
  }, [ended]);

  if (ended) return null;

  const units = [
    { label: 'Days', value: Math.floor(left / 86400) },
    { label: 'Hours', value: Math.floor(left / 3600) % 24 },
    { label: 'Minutes', value: Math.floor(left / 60) % 60 },
    { label: 'Seconds', value: left % 60 },
  ];

  return (
    <section className="card glass countdown" aria-labelledby="countdown-heading">
      <div className="stack-tight">
        <h2 id="countdown-heading">
          Back together <span className="serif-accent">in church</span>
        </h2>
        <p className="small muted">
          <time dateTime={startsAt}>Sunday 10 January 2027 at 10:00</time>
        </p>
      </div>
      <div className="countdown-clock" role="timer" aria-labelledby="countdown-heading">
        {units.map((u) => (
          <div key={u.label} className="countdown-unit">
            <strong>{String(u.value).padStart(2, '0')}</strong>
            <span className="small muted">{u.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
