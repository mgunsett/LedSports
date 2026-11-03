import React, { useId } from 'react';
import { Box } from '@chakra-ui/react';
import { motion, useReducedMotion } from 'framer-motion';

// Cancha dibujada en SVG con medidas reales (105 x 68 m): escala con el contenedor
// sin deformarse. Las posiciones se expresan en metros, con el arco propio a la
// izquierda (x = 0) y la banda izquierda del jugador arriba (y = 0).
const PITCH = { length: 105, width: 68 };

const POSITIONS = {
  arquero: { x: 5, y: 34 },
  'defensor central': { x: 20, y: 34 },
  defensor: { x: 20, y: 34 },
  'lateral izquierdo': { x: 27, y: 9 },
  'lateral derecho': { x: 27, y: 59 },
  'mediocampista central': { x: 40, y: 34 },
  mediocampista: { x: 50, y: 34 },
  'mediocampista izquierdo': { x: 52, y: 12 },
  'mediocampista derecho': { x: 52, y: 56 },
  'mediocampista ofensivo': { x: 66, y: 34 },
  'extremo izquierdo': { x: 82, y: 10 },
  'extremo derecho': { x: 82, y: 58 },
  delantero: { x: 89, y: 34 },
};

const LINE = 'rgba(255, 255, 255, 0.55)';
// Arco del área: círculo de 9,15 m centrado en el punto penal (11 m), cortado en la línea del área (16,5 m)
const ARC_DY = Math.sqrt(9.15 ** 2 - 5.5 ** 2);

const Half = ({ mirror }) => (
  <g transform={mirror ? `translate(${PITCH.length} 0) scale(-1 1)` : undefined}>
    <rect x="0" y="13.84" width="16.5" height="40.32" />
    <rect x="0" y="24.84" width="5.5" height="18.32" />
    <path d={`M 16.5 ${34 - ARC_DY} A 9.15 9.15 0 0 1 16.5 ${34 + ARC_DY}`} />
    <circle cx="11" cy="34" r="0.45" fill={LINE} stroke="none" />
    <rect x="-1.6" y="30.34" width="1.6" height="7.32" />
  </g>
);

const SoccerFieldPosition = ({ position = '', orientation = 'horizontal' }) => {
  // useId devuelve ":r0:"; los dos puntos rompen url(#...) y los selectores CSS
  const id = `pitch${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const reduceMotion = useReducedMotion();
  const vertical = orientation === 'vertical';
  const spot = POSITIONS[(position || '').trim().toLowerCase()] || { x: 52.5, y: 34 };

  // En vertical el equipo ataca hacia arriba: (x, y) -> (y, 105 - x)
  const view = vertical ? '-3 -3 74 111' : '-3 -3 111 74';
  const rotate = vertical ? `matrix(0 -1 1 0 0 ${PITCH.length})` : undefined;

  return (
    <Box w="100%" lineHeight={0}>
      <svg viewBox={view} width="100%" role="img" aria-label={`Posición en cancha: ${position || 'sin datos'}`}>
        <defs>
          {/* Grosor de línea constante (1px) a cualquier tamaño de cancha */}
          <style>{`.${id}-lines * { vector-effect: non-scaling-stroke; }`}</style>
          <radialGradient id={`${id}-heat`}>
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f97316" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={rotate}>
          <g className={`${id}-lines`} fill="none" stroke={LINE} strokeWidth="1">
            <rect x="0" y="0" width={PITCH.length} height={PITCH.width} rx="0.8" />
            <line x1="52.5" y1="0" x2="52.5" y2={PITCH.width} />
            <circle cx="52.5" cy="34" r="9.15" />
            <circle cx="52.5" cy="34" r="0.45" fill={LINE} stroke="none" />
            <Half />
            <Half mirror />
          </g>

          <motion.g
            initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <circle cx={spot.x} cy={spot.y} r="12" fill={`url(#${id}-heat)`} />
            <circle cx={spot.x} cy={spot.y} r="2.6" fill="#fb923c" />
          </motion.g>
        </g>
      </svg>
    </Box>
  );
};

export default SoccerFieldPosition;
