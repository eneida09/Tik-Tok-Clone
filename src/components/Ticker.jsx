import { useRef, useEffect, useState } from 'react';

const Ticker = ({ text, speed = 50, direction = 'left' }) => {
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const step = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      setOffset((prev) => {
        const movement = (speed * delta) / 1000; // pixels per second
        if (direction === 'left') {
          return prev - movement;
        } else {
          return prev + movement;
        }
      });

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [speed, direction]);

  // reset when text fully scrolls out
  useEffect(() => {
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const textWidth = containerRef.current?.firstChild?.offsetWidth || 0;

    if (direction === 'left' && -offset > textWidth) {
      setOffset(containerWidth);
    } else if (direction === 'right' && offset > containerWidth) {
      setOffset(-textWidth);
    }
  }, [offset, direction]);

  return (
    <div
      ref={containerRef}
      style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        width: '100%',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          transform: `translateX(${offset}px)`,
          willChange: 'transform',
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default Ticker;
