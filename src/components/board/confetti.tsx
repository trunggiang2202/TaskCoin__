'use client';

import { useMemo } from 'react';

const confettiColors = ['#26BFCB', '#13A35A', '#FBBF24', '#F472B6', '#818CF8'];

export function Confetti() {
  const confettiPieces = useMemo(() => {
    return Array.from({ length: 150 }).map((_, index) => {
      const style = {
        left: `${Math.random() * 100}%`,
        backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        animation: `fall ${Math.random() * 2 + 3}s ${Math.random() * 4}s linear infinite`,
        transform: `rotate(${Math.random() * 360}deg)`,
        opacity: Math.random(),
      };
      return <div key={index} className="confetti-piece" style={style} />;
    });
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }
        .confetti-piece {
          position: absolute;
          width: 8px;
          height: 16px;
          top: -20px;
          z-index: 100;
          pointer-events: none;
        }
      `}</style>
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
        {confettiPieces}
      </div>
    </>
  );
}
