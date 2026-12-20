const VIEWBOX = "0 0 100 100";
const STROKE_WIDTH = 4;

// Triángulos equiláteros aproximados, con margen para la punta en miter
const TRIANGLE_DOWN = "12,18 88,18 50,86";
const TRIANGLE_UP = "12,82 88,82 50,14";

// Barra horizontal: más ancha que el triángulo, como en el símbolo clásico
const BAR_X_START = 2;
const BAR_X_END = 98;
const EARTH_BAR_Y = 58;
const AIR_BAR_Y = 42;

type ElementSymbol = {
  name: string;
  strokeClass: string;
  points: string;
  barY?: number;
};

const ELEMENTS: ElementSymbol[] = [
  { name: "Tierra", strokeClass: "stroke-earth", points: TRIANGLE_DOWN, barY: EARTH_BAR_Y },
  { name: "Agua", strokeClass: "stroke-water", points: TRIANGLE_DOWN },
  { name: "Fuego", strokeClass: "stroke-fire", points: TRIANGLE_UP },
  { name: "Aire", strokeClass: "stroke-air", points: TRIANGLE_UP, barY: AIR_BAR_Y },
];

export const ElementSymbols = () => (
  <ul className="grid grid-cols-2 gap-x-12 gap-y-10 md:grid-cols-4 md:gap-16">
    {ELEMENTS.map(({ name, strokeClass, points, barY }) => (
      <li key={name} className="flex justify-center">
        <svg
          viewBox={VIEWBOX}
          role="img"
          aria-label={name}
          className={`w-20 h-20 fill-none md:w-24 md:h-24 ${strokeClass}`}
          strokeWidth={STROKE_WIDTH}
        >
          <polygon points={points} />
          {barY !== undefined && <line x1={BAR_X_START} y1={barY} x2={BAR_X_END} y2={barY} />}
        </svg>
      </li>
    ))}
  </ul>
);

export default ElementSymbols;
