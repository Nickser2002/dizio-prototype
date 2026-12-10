import React, { forwardRef } from 'react';

/**
 * Dizio Brand Tokens (from `tokens.json` & `Файл бренда Dizio.md` · 2026-12-01)
 * Icon rule: Solar Linear, stroke = size / 16 (1.5px inside a 24x24 viewBox).
 */
export const DIZIO_BRAND_TOKENS = {
  brand: 'Dizio',
  version: '2026-12-01',
  color: {
    baseLight: '#F6F4F9',
    canvas: '#FAF9FC',
    surface: '#FFFFFF',
    accentDusk: '#3F2B46',
    textPrimary: '#69576F',
    textMuted: '#9C90A2',
    line: '#D3CED6',
    hairline: 'rgba(63, 43, 70, 0.09)',
    accentElectric: '#6B3CF5',
    patternOnDusk: '#4B3453',
    patternOnLight: '#EDE7F5',
    stageDark: '#150A19',
  },
  font: {
    family: 'Inter',
    weight: { heading: 500, body: 400 },
  },
  radius: {
    card: 24,
    photoSingleCorner1920: 180,
  },
  icon: {
    set: 'Solar',
    style: 'Linear',
    strokeRatio: 1 / 16,
    viewBoxStroke: 1.5,
  },
};

// Authentic 480 Design Solar continuous superellipse / squircle hull (2..22)
const SQUIRCLE_2_22 =
  'M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z';

// Authentic Solar vertical document squircle hull (3..21 x 2..22)
const DOC_HULL =
  'M3 10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H13C16.7712 2 18.6569 2 19.8284 3.17157C21 4.34315 21 6.22876 21 10V14C21 17.7712 21 19.6569 19.8284 20.8284C18.6569 22 16.7712 22 13 22H11C7.22876 22 5.34315 22 4.17157 20.8284C3 19.6569 3 17.7712 3 14V10Z';

function createSolarIcon(displayName, renderPaths) {
  const Component = forwardRef(function SolarSvgIcon(
    {
      size = 24,
      color = 'currentColor',
      strokeWidth = 1.5,
      duotone = false,
      className = '',
      children,
      ...props
    },
    ref
  ) {
    const sec = duotone ? 0.5 : 1;
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        data-solar-icon={displayName}
        className={className}
        {...props}
      >
        {renderPaths(sec)}
        {children}
      </svg>
    );
  });
  Component.displayName = `Solar${displayName}`;
  return Component;
}

/* ============================================================================
 * 1. NAVIGATION, LAYOUT & WORKSPACE (Solar Widget / Layers / Table / Grid)
 * ========================================================================== */

export const Dashboard = createSolarIcon('Dashboard', (sec) => (
  <>
    <path d="M2.5 6.5C2.5 4.61438 2.5 3.67157 3.08579 3.08579C3.67157 2.5 4.61438 2.5 6.5 2.5C8.38562 2.5 9.32843 2.5 9.91421 3.08579C10.5 3.67157 10.5 4.61438 10.5 6.5C10.5 8.38562 10.5 9.32843 9.91421 9.91421C9.32843 10.5 8.38562 10.5 6.5 10.5C4.61438 10.5 3.67157 10.5 3.08579 9.91421C2.5 9.32843 2.5 8.38562 2.5 6.5Z" />
    <path
      opacity={sec}
      d="M13.5 6.5C13.5 4.61438 13.5 3.67157 14.0858 3.08579C14.6716 2.5 15.6144 2.5 17.5 2.5C19.3856 2.5 20.3284 2.5 20.9142 3.08579C21.5 3.67157 21.5 4.61438 21.5 6.5C21.5 8.38562 21.5 9.32843 20.9142 9.91421C20.3284 10.5 19.3856 10.5 17.5 10.5C15.6144 10.5 14.6716 10.5 14.0858 9.91421C13.5 9.32843 13.5 8.38562 13.5 6.5Z"
    />
    <path
      opacity={sec}
      d="M2.5 17.5C2.5 15.6144 2.5 14.6716 3.08579 14.0858C3.67157 13.5 4.61438 13.5 6.5 13.5C8.38562 13.5 9.32843 13.5 9.91421 14.0858C10.5 14.6716 10.5 15.6144 10.5 17.5C10.5 19.3856 10.5 20.3284 9.91421 20.9142C9.32843 21.5 8.38562 21.5 6.5 21.5C4.61438 21.5 3.67157 21.5 3.08579 20.9142C2.5 20.3284 2.5 19.3856 2.5 17.5Z"
    />
    <path d="M13.5 17.5C13.5 15.6144 13.5 14.6716 14.0858 14.0858C14.6716 13.5 15.6144 13.5 17.5 13.5C19.3856 13.5 20.3284 13.5 20.9142 14.0858C21.5 14.6716 21.5 15.6144 21.5 17.5C21.5 19.3856 21.5 20.3284 20.9142 20.9142C20.3284 21.5 19.3856 21.5 17.5 21.5C15.6144 21.5 14.6716 21.5 14.0858 20.9142C13.5 20.3284 13.5 19.3856 13.5 17.5Z" />
  </>
));

export const Grid = createSolarIcon('Grid', (sec) => (
  <>
    <path d={SQUIRCLE_2_22} />
    <path opacity={sec} d="M2 12H22" />
    <path opacity={sec} d="M12 2V22" />
  </>
));

export const Table = createSolarIcon('Table', (sec) => (
  <>
    <path d={SQUIRCLE_2_22} />
    <path d="M2 9H22" />
    <path opacity={sec} d="M2 15.5H22" />
    <path opacity={sec} d="M9 9V22" />
  </>
));

export const Split = createSolarIcon('Split', (sec) => (
  <>
    <path d={SQUIRCLE_2_22} />
    <path opacity={sec} d="M12 2V22" />
    <path opacity={sec} d="M5.5 8.5H8.5M5.5 12H8.5" />
    <path opacity={sec} d="M15.5 8.5H18.5M15.5 12H18.5M15.5 15.5H18.5" />
  </>
));

export const PanelLeft = createSolarIcon('PanelLeft', (sec) => (
  <>
    <path d={SQUIRCLE_2_22} />
    <path opacity={sec} d="M8.5 2V22" />
  </>
));

export const List = createSolarIcon('List', (sec) => (
  <>
    <path d="M9 6H20" />
    <path opacity={sec} d="M9 12H20" />
    <path d="M9 18H20" />
    <circle cx="4.5" cy="6" r="1.25" />
    <circle opacity={sec} cx="4.5" cy="12" r="1.25" />
    <circle cx="4.5" cy="18" r="1.25" />
  </>
));

export const Menu = createSolarIcon('Menu', (sec) => (
  <>
    <path d="M4 7H20" />
    <path opacity={sec} d="M4 12H20" />
    <path d="M4 17H20" />
  </>
));

export const MoreHorizontal = createSolarIcon('MoreHorizontal', (sec) => (
  <>
    <circle cx="6" cy="12" r="1.5" />
    <circle opacity={sec} cx="12" cy="12" r="1.5" />
    <circle cx="18" cy="12" r="1.5" />
  </>
));

export const MoreVertical = createSolarIcon('MoreVertical', (sec) => (
  <>
    <circle cx="12" cy="6" r="1.5" />
    <circle opacity={sec} cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="18" r="1.5" />
  </>
));

export const Layers = createSolarIcon('Layers', (sec) => (
  <>
    <path d="M10.42 3.32C11.21 2.89 12.79 2.89 13.58 3.32L19.83 6.72C20.99 7.35 20.99 8.65 19.83 9.28L13.58 12.68C12.79 13.11 11.21 13.11 10.42 12.68L4.17 9.28C3.01 8.65 3.01 7.35 4.17 6.72L10.42 3.32Z" />
    <path opacity={sec} d="M3.5 12.5L10.42 16.26C11.21 16.69 12.79 16.69 13.58 16.26L20.5 12.5" />
    <path opacity={sec} d="M3.5 16.5L10.42 20.26C11.21 20.69 12.79 20.69 13.58 20.26L20.5 16.5" />
  </>
));

/* ============================================================================
 * 2. HORECA, FACTORY, LOGISTICS & COMMERCE (Box / Package / Cart / Factory)
 * ========================================================================== */

export const Box = createSolarIcon('Box', (sec) => (
  <>
    <path d="M10.23 2.82C11.31 2.23 12.69 2.23 13.77 2.82L19.27 5.82C20.33 6.4 21 7.52 21 8.73V15.27C21 16.48 20.33 17.6 19.27 18.18L13.77 21.18C12.69 21.77 11.31 21.77 10.23 21.18L4.73 18.18C3.67 17.6 3 16.48 3 15.27V8.73C3 7.52 3.67 6.4 4.73 5.82L10.23 2.82Z" />
    <path opacity={sec} d="M3.4 7.1L12 11.8L20.6 7.1" />
    <path opacity={sec} d="M12 11.8V21.5" />
    <path opacity={sec} d="M7.6 4.4L16.3 9.2" />
  </>
));

export const Package = Box;

export const PackageCheck = createSolarIcon('PackageCheck', (sec) => (
  <>
    <path d="M21 12.2V8.73C21 7.52 20.33 6.4 19.27 5.82L13.77 2.82C12.69 2.23 11.31 2.23 10.23 2.82L4.73 5.82C3.67 6.4 3 7.52 3 8.73V15.27C3 16.48 3.67 17.6 4.73 18.18L10.23 21.18C11.02 21.61 11.95 21.72 12.8 21.5" />
    <path opacity={sec} d="M3.4 7.1L12 11.8L20.6 7.1" />
    <path opacity={sec} d="M12 11.8V21.4" />
    <path d="M15.5 18L17.3 19.8L21 16" />
  </>
));

export const Factory = createSolarIcon('Factory', (sec) => (
  <>
    <path d="M2 21H22" />
    <path d="M3.5 21V9.5C3.5 8.1 4.1 7.5 5.5 7.5H8.5C9.9 7.5 10.5 8.1 10.5 9.5V12.5L15 9.5V12.5L19.5 9.5C20.1 9.1 20.5 9.5 20.5 10.2V21" />
    <path opacity={sec} d="M5.5 7.5V4.5C5.5 3.67 6.17 3 7 3C7.83 3 8.5 3.67 8.5 4.5V7.5" />
    <path opacity={sec} d="M7 15.5H8M12.5 15.5H13.5M16.5 15.5H17.5" />
  </>
));

export const Building = createSolarIcon('Building', (sec) => (
  <>
    <path d="M2 22H22" />
    <path d="M4 22V8C4 5.17 4 3.76 4.88 2.88C5.76 2 7.17 2 10 2H14C16.83 2 18.24 2 19.12 2.88C20 3.76 20 5.17 20 8V22" />
    <path opacity={sec} d="M8 6.5H10.5M13.5 6.5H16M8 10.5H10.5M13.5 10.5H16M8 14.5H10.5M13.5 14.5H16" />
    <path d="M10 22V18.5C10 17.95 10.45 17.5 11 17.5H13C13.55 17.5 14 17.95 14 18.5V22" />
  </>
));

export const Home = createSolarIcon('Home', (sec) => (
  <>
    <path d="M3 11.4C3 9.95 3 9.22 3.33 8.59C3.66 7.96 4.25 7.52 5.43 6.65L9.43 3.69C10.7 2.75 11.33 2.28 12 2.28C12.67 2.28 13.3 2.75 14.57 3.69L18.57 6.65C19.75 7.52 20.34 7.96 20.67 8.59C21 9.22 21 9.95 21 11.4V16.5C21 18.86 21 20.04 20.27 20.77C19.54 21.5 18.36 21.5 16 21.5H8C5.64 21.5 4.46 21.5 3.73 20.77C3 20.04 3 18.86 3 16.5V11.4Z" />
    <path opacity={sec} d="M10 17.5H14" />
  </>
));

export const Cart = createSolarIcon('Cart', (sec) => (
  <>
    <path d="M3 3.5H4.68C5.53 3.5 6.26 4.1 6.42 4.93L7.93 12.77C8.17 14.01 9.25 14.9 10.51 14.9H16.92C18.08 14.9 19.1 14.14 19.44 13.03L20.89 8.27C21.25 7.09 20.37 5.9 19.14 5.9H6.8" />
    <circle opacity={sec} cx="10" cy="19.25" r="1.75" />
    <circle opacity={sec} cx="17" cy="19.25" r="1.75" />
  </>
));

export const Bag = createSolarIcon('Bag', (sec) => (
  <>
    <path d="M4.38 11.84C4.73 8.95 4.9 7.5 5.89 6.63C6.88 5.75 8.33 5.75 11.24 5.75H12.76C15.67 5.75 17.12 5.75 18.11 6.63C19.1 7.5 19.27 8.95 19.62 11.84L20.1 15.84C20.53 19.4 20.75 21.18 19.72 22.34C18.7 23.5 16.91 23.5 13.33 23.5H10.67C7.09 23.5 5.3 23.5 4.28 22.34C3.25 21.18 3.47 19.4 3.9 15.84L4.38 11.84Z" transform="translate(0 -1.75)" />
    <path opacity={sec} d="M8.5 7V5.75C8.5 3.82 10.07 2.25 12 2.25C13.93 2.25 15.5 3.82 15.5 5.75V7" />
  </>
));

export const Truck = createSolarIcon('Truck', (sec) => (
  <>
    <path d="M2 7.5C2 5.61 2 4.67 2.59 4.09C3.17 3.5 4.11 3.5 6 3.5H11C12.89 3.5 13.83 3.5 14.41 4.09C15 4.67 15 5.61 15 7.5V16.5H9M2 12V14.5C2 15.6 2.9 16.5 4 16.5H5" />
    <path opacity={sec} d="M15 7.5H17.6C18.67 7.5 19.2 7.5 19.64 7.77C20.09 8.03 20.34 8.5 20.85 9.44L21.56 10.76C21.85 11.3 22 11.57 22 11.88V14.5C22 15.6 21.1 16.5 20 16.5H19" />
    <circle cx="7" cy="17.25" r="2.25" />
    <circle cx="17" cy="17.25" r="2.25" />
  </>
));

export const Armchair = createSolarIcon('Armchair', (sec) => (
  <>
    <path d="M6 11V7.5C6 5.01 8.01 3 10.5 3H13.5C15.99 3 18 5.01 18 7.5V11" />
    <path d="M4.5 11C3.4 11 2.5 11.9 2.5 13C2.5 13.86 3.04 14.59 3.8 14.87V16.5C3.8 17.88 4.92 19 6.3 19H17.7C19.08 19 20.2 17.88 20.2 16.5V14.87C20.96 14.59 21.5 13.86 21.5 13C21.5 11.9 20.6 11 19.5 11C18.4 11 17.5 11.9 17.5 13V14.5H6.5V13C6.5 11.9 5.6 11 4.5 11Z" />
    <path opacity={sec} d="M6.5 19L5.5 21.5M17.5 19L18.5 21.5" />
  </>
));

export const Sofa = Armchair;

/* ============================================================================
 * 3. MAGIC, AI, DESIGN & VISUALIZER (Magic / Sparkles / Camera / Pen / Sliders)
 * ========================================================================== */

export const Sparkles = createSolarIcon('Sparkles', (sec) => (
  <>
    <path d="M10.5 3.5C11.15 7.2 12.8 8.85 16.5 9.5C12.8 10.15 11.15 11.8 10.5 15.5C9.85 11.8 8.2 10.15 4.5 9.5C8.2 8.85 9.85 7.2 10.5 3.5Z" />
    <path opacity={sec} d="M18 14.5C18.35 16.4 19.1 17.15 21 17.5C19.1 17.85 18.35 18.6 18 20.5C17.65 18.6 16.9 17.85 15 17.5C16.9 17.15 17.65 16.4 18 14.5Z" />
  </>
));

export const Magic = Sparkles;

export const Camera = createSolarIcon('Camera', (sec) => (
  <>
    <path d="M3 13.2C3 10.1 3 8.55 3.92 7.55C4.52 6.9 5.42 6.72 6.9 6.67C7.54 6.65 7.98 6.26 8.27 5.68L8.65 4.92C9.13 3.96 9.37 3.48 9.82 3.21C10.27 2.95 10.81 2.95 11.88 2.95H12.12C13.19 2.95 13.73 2.95 14.18 3.21C14.63 3.48 14.87 3.96 15.35 4.92L15.73 5.68C16.02 6.26 16.46 6.65 17.1 6.67C18.58 6.72 19.48 6.9 20.08 7.55C21 8.55 21 10.1 21 13.2V14.4C21 17.68 21 19.32 19.97 20.34C18.95 21.35 17.3 21.35 14 21.35H10C6.7 21.35 5.05 21.35 4.03 20.34C3 19.32 3 17.68 3 14.4V13.2Z" />
    <circle opacity={sec} cx="12" cy="13.5" r="3.5" />
    <path opacity={sec} d="M17.5 10H17.51" />
  </>
));

export const Image = createSolarIcon('Image', (sec) => (
  <>
    <path d={SQUIRCLE_2_22} />
    <circle opacity={sec} cx="8.5" cy="8.5" r="1.75" />
    <path opacity={sec} d="M3 16.5L7.6 12.7C8.48 11.98 9.75 12.03 10.57 12.82L15.2 17.3M13.8 15.9L16.1 13.8C16.92 13.06 18.16 13.08 18.96 13.85L21.5 16.3" />
  </>
));

export const Pen = createSolarIcon('Pen', (sec) => (
  <>
    <path d="M14.36 4.08L15.92 2.52C17.09 1.35 18.99 1.35 20.16 2.52L21.48 3.84C22.65 5.01 22.65 6.91 21.48 8.08L9.65 19.91C8.89 20.67 7.9 21.17 6.84 21.35L3.32 21.93C2.63 22.05 2.03 21.45 2.15 20.76L2.73 17.24C2.91 16.18 3.41 15.19 4.17 14.43L14.36 4.08Z" />
    <path opacity={sec} d="M13.5 5L19 10.5" />
  </>
));

export const Sliders = createSolarIcon('Sliders', (sec) => (
  <>
    <path opacity={sec} d="M3 7H9.5M14.5 7H21" />
    <circle cx="12" cy="7" r="2.25" />
    <path opacity={sec} d="M3 17H7.5M12.5 17H21" />
    <circle cx="10" cy="17" r="2.25" />
  </>
));

export const FlipHorizontal = createSolarIcon('FlipHorizontal', (sec) => (
  <>
    <path opacity={sec} d="M12 3V21" />
    <path d="M8.5 7L3.5 17H8.5V7Z" />
    <path opacity={sec} d="M15.5 7L20.5 17H15.5V7Z" />
  </>
));

export const Sun = createSolarIcon('Sun', (sec) => (
  <>
    <circle cx="12" cy="12" r="4.5" />
    <path opacity={sec} d="M12 2.5V4.5M12 19.5V21.5M4.5 12H2.5M21.5 12H19.5M5.64 5.64L7.05 7.05M16.95 16.95L18.36 18.36M18.36 5.64L16.95 7.05M7.05 16.95L5.64 18.36" />
  </>
));

export const Swatch = createSolarIcon('Swatch', (sec) => (
  <>
    <path d="M4 6C4 4.34 5.34 3 7 3H9C10.66 3 12 4.34 12 6V18C12 19.66 10.66 21 9 21H7C5.34 21 4 19.66 4 18V6Z" />
    <path opacity={sec} d="M12 7.5L15.4 4.8C16.7 3.76 18.59 3.98 19.63 5.28C20.67 6.58 20.45 8.47 19.15 9.51L12 15.2" />
    <path opacity={sec} d="M11 21H18C19.66 21 21 19.66 21 18C21 16.34 19.66 15 18 15H13.5" />
    <circle cx="8" cy="17.25" r="1" />
  </>
));

export const Ruler = createSolarIcon('Ruler', (sec) => (
  <>
    <path d="M5.6 19.8L19.8 5.6C20.9 4.5 20.9 2.7 19.8 1.6L18.4 0.2" transform="translate(0 1.5)" />
    <path d="M3.5 16.2L16.2 3.5C17.3 2.4 19.1 2.4 20.2 3.5L20.5 3.8C21.6 4.9 21.6 6.7 20.5 7.8L7.8 20.5C6.7 21.6 4.9 21.6 3.8 20.5L3.5 20.2C2.4 19.1 2.4 17.3 3.5 16.2Z" />
    <path opacity={sec} d="M7 12.7L9 14.7M10.2 9.5L12.7 12M13.4 6.3L15.4 8.3" />
  </>
));

/* ============================================================================
 * 4. SEARCH, FILTER, ACTIONS & CONTROLS
 * ========================================================================== */

export const Search = createSolarIcon('Search', (sec) => (
  <>
    <circle cx="11.5" cy="11.5" r="8.5" />
    <path opacity={sec} d="M18 18L21.5 21.5" />
  </>
));

export const Command = createSolarIcon('Command', (sec) => (
  <>
    <path d="M9 9V6C9 4.34 7.66 3 6 3C4.34 3 3 4.34 3 6C3 7.66 4.34 9 6 9H18C19.66 9 21 7.66 21 6C21 4.34 19.66 3 18 3C16.34 3 15 4.34 15 6V18C15 19.66 16.34 21 18 21C19.66 21 21 19.66 21 18C21 16.34 19.66 15 18 15H6C4.34 15 3 16.34 3 18C3 19.66 4.34 21 6 21C7.66 21 9 19.66 9 18V9Z" />
    <path opacity={sec} d="M9 9H15V15H9V9Z" />
  </>
));

export const Filter = createSolarIcon('Filter', (sec) => (
  <>
    <path d="M3.5 5.5C3.5 4.4 4.4 3.5 5.5 3.5H18.5C19.6 3.5 20.5 4.4 20.5 5.5C20.5 6.23 20.17 6.91 19.6 7.36L14.4 11.46C13.83 11.91 13.5 12.59 13.5 13.32V18.2C13.5 19.45 12.22 20.28 11.08 19.77L10.38 19.46C9.84 19.22 9.5 18.69 9.5 18.1V13.32C9.5 12.59 9.17 11.91 8.6 11.46L3.9 7.36C3.65 6.91 3.5 6.23 3.5 5.5Z" />
    <path opacity={sec} d="M7 6.5H17" />
  </>
));

export const Plus = createSolarIcon('Plus', () => (
  <>
    <path d="M12 5V19" />
    <path d="M5 12H19" />
  </>
));

export const PlusCircle = createSolarIcon('PlusCircle', (sec) => (
  <>
    <path opacity={sec} d={SQUIRCLE_2_22} />
    <path d="M12 8.5V15.5M8.5 12H15.5" />
  </>
));

export const Minus = createSolarIcon('Minus', () => <path d="M5 12H19" />);

export const MinusCircle = createSolarIcon('MinusCircle', (sec) => (
  <>
    <path opacity={sec} d={SQUIRCLE_2_22} />
    <path d="M8.5 12H15.5" />
  </>
));

export const Close = createSolarIcon('Close', () => (
  <>
    <path d="M18 6L6 18" />
    <path d="M6 6L18 18" />
  </>
));

export const Trash = createSolarIcon('Trash', (sec) => (
  <>
    <path d="M4 6.5H20" />
    <path d="M18.4 6.5L17.75 16.3C17.58 18.88 17.49 20.17 16.64 20.96C15.79 21.75 14.5 21.75 11.91 21.75C9.32 21.75 8.03 21.75 7.18 20.96C6.33 20.17 6.24 18.88 6.07 16.3L5.6 6.5" />
    <path opacity={sec} d="M9 6.5C9.2 4.3 10.1 2.75 12 2.75C13.9 2.75 14.8 4.3 15 6.5" />
    <path opacity={sec} d="M10 11V16.5M14 11V16.5" />
  </>
));

export const Copy = createSolarIcon('Copy', (sec) => (
  <>
    <path d="M6 11C6 8.17 6 6.76 6.88 5.88C7.76 5 9.17 5 12 5H15C17.83 5 19.24 5 20.12 5.88C21 6.76 21 8.17 21 11V16C21 18.83 21 20.24 20.12 21.12C19.24 22 17.83 22 15 22H12C9.17 22 7.76 22 6.88 21.12C6 20.24 6 18.83 6 16V11Z" />
    <path opacity={sec} d="M6 19C4.34 19 3 17.66 3 16V10C3 6.23 3 4.34 4.17 3.17C5.34 2 7.23 2 11 2H15C16.66 2 18 3.34 18 5" />
  </>
));

export const Refresh = createSolarIcon('Refresh', (sec) => (
  <>
    <path d="M20.2 10.5C19.5 6.25 15.82 3 11.4 3C6.48 3 2.5 6.98 2.5 11.9C2.5 16.82 6.48 20.8 11.4 20.8C15.14 20.8 18.35 18.49 19.66 15.2" />
    <path opacity={sec} d="M21 6V10.8H16.2" />
  </>
));

export const RotateCcw = createSolarIcon('RotateCcw', (sec) => (
  <>
    <path d="M3.8 10.5C4.5 6.25 8.18 3 12.6 3C17.52 3 21.5 6.98 21.5 11.9C21.5 16.82 17.52 20.8 12.6 20.8C8.86 20.8 5.65 18.49 4.34 15.2" />
    <path opacity={sec} d="M3 6V10.8H7.8" />
  </>
));

export const Share = createSolarIcon('Share', (sec) => (
  <>
    <path opacity={sec} d="M12 2.5H10C6.23 2.5 4.34 2.5 3.17 3.67C2 4.84 2 6.73 2 10.5V13.5C2 17.27 2 19.16 3.17 20.33C4.34 21.5 6.23 21.5 10 21.5H13.5C17.27 21.5 19.16 21.5 20.33 20.33C21.5 19.16 21.5 17.27 21.5 13.5V12" />
    <path d="M11 13L21 3M21 3H15.5M21 3V8.5" />
  </>
));

export const ExternalLink = Share;

export const Download = createSolarIcon('Download', (sec) => (
  <>
    <path opacity={sec} d="M3 15C3 17.83 3 19.24 3.88 20.12C4.76 21 6.17 21 9 21H15C17.83 21 19.24 21 20.12 20.12C21 19.24 21 17.83 21 15" />
    <path d="M12 3V16M12 16L16 11.6M12 16L8 11.6" />
  </>
));

export const Upload = createSolarIcon('Upload', (sec) => (
  <>
    <path opacity={sec} d="M3 15C3 17.83 3 19.24 3.88 20.12C4.76 21 6.17 21 9 21H15C17.83 21 19.24 21 20.12 20.12C21 19.24 21 17.83 21 15" />
    <path d="M12 16V3M12 3L16 7.4M12 3L8 7.4" />
  </>
));

export const Paperclip = createSolarIcon('Paperclip', () => (
  <path d="M19.4 11.5L11.6 19.3C9.45 21.45 5.97 21.45 3.82 19.3C1.67 17.15 1.67 13.67 3.82 11.52L12.1 3.24C13.54 1.8 15.86 1.8 17.3 3.24C18.74 4.68 18.74 7 17.3 8.44L9.4 16.34C8.68 17.06 7.52 17.06 6.8 16.34C6.08 15.62 6.08 14.46 6.8 13.74L14.2 6.34" />
));

/* ============================================================================
 * 5. ARROWS & CHEVRONS (Solar Round Arrow / Alt Arrow)
 * ========================================================================== */

export const ArrowRight = createSolarIcon('ArrowRight', () => (
  <>
    <path d="M4 12H20" />
    <path d="M14 6L20 12L14 18" />
  </>
));

export const ArrowLeft = createSolarIcon('ArrowLeft', () => (
  <>
    <path d="M20 12H4" />
    <path d="M10 6L4 12L10 18" />
  </>
));

export const ArrowUp = createSolarIcon('ArrowUp', () => (
  <>
    <path d="M12 20V4" />
    <path d="M6 10L12 4L18 10" />
  </>
));

export const ArrowDown = createSolarIcon('ArrowDown', () => (
  <>
    <path d="M12 4V20" />
    <path d="M6 14L12 20L18 14" />
  </>
));

export const ArrowUpRight = createSolarIcon('ArrowUpRight', () => (
  <>
    <path d="M7 17L17 7" />
    <path d="M8.5 7H17V15.5" />
  </>
));

export const ArrowDownRight = createSolarIcon('ArrowDownRight', () => (
  <>
    <path d="M7 7L17 17" />
    <path d="M17 8.5V17H8.5" />
  </>
));

export const ArrowUpDown = createSolarIcon('ArrowUpDown', (sec) => (
  <>
    <path d="M8 4V19M8 4L4.5 7.5M8 4L11.5 7.5" />
    <path opacity={sec} d="M16 20V5M16 20L12.5 16.5M16 20L19.5 16.5" />
  </>
));

export const ChevronRight = createSolarIcon('ChevronRight', () => <path d="M9 5L15 12L9 19" />);
export const ChevronLeft = createSolarIcon('ChevronLeft', () => <path d="M15 5L9 12L15 19" />);
export const ChevronDown = createSolarIcon('ChevronDown', () => <path d="M19 9L12 15L5 9" />);
export const ChevronUp = createSolarIcon('ChevronUp', () => <path d="M19 15L12 9L5 15" />);

export const ChevronsUpDown = createSolarIcon('ChevronsUpDown', (sec) => (
  <>
    <path d="M8 9.5L12 5.5L16 9.5" />
    <path opacity={sec} d="M8 14.5L12 18.5L16 14.5" />
  </>
));

export const ChevronsLeft = createSolarIcon('ChevronsLeft', (sec) => (
  <>
    <path d="M12.5 6L6.5 12L12.5 18" />
    <path opacity={sec} d="M17.5 6L11.5 12L17.5 18" />
  </>
));

export const ChevronsRight = createSolarIcon('ChevronsRight', (sec) => (
  <>
    <path d="M11.5 6L17.5 12L11.5 18" />
    <path opacity={sec} d="M6.5 6L12.5 12L6.5 18" />
  </>
));

/* ============================================================================
 * 6. STATUS, TRUST, TIME & DOCUMENTS (CheckCircle / ShieldCheck / Clock / Doc)
 * ========================================================================== */

export const Check = createSolarIcon('Check', () => <path d="M5 12.5L9.5 17L19 7.5" />);

export const CheckCircle = createSolarIcon('CheckCircle', (sec) => (
  <>
    <path opacity={sec} d={SQUIRCLE_2_22} />
    <path d="M8.5 12.5L10.8 14.8L15.8 9.5" />
  </>
));

export const Clock = createSolarIcon('Clock', (sec) => (
  <>
    <circle opacity={sec} cx="12" cy="12" r="9.5" />
    <path d="M12 7.5V12L15 14.2" />
  </>
));

export const Calendar = createSolarIcon('Calendar', (sec) => (
  <>
    <path d="M3 11C3 7.23 3 5.34 4.17 4.17C5.34 3 7.23 3 11 3H13C16.77 3 18.66 3 19.83 4.17C21 5.34 21 7.23 21 11V14C21 17.77 21 19.66 19.83 20.83C18.66 22 16.77 22 13 22H11C7.23 22 5.34 22 4.17 20.83C3 19.66 3 17.77 3 14V11Z" />
    <path opacity={sec} d="M8 2V4.5M16 2V4.5M3.5 9H20.5" />
  </>
));

export const Document = createSolarIcon('Document', (sec) => (
  <>
    <path d={DOC_HULL} />
    <path opacity={sec} d="M8 8.5H16M8 12.5H16M8 16.5H12.5" />
  </>
));

export const FileText = Document;

export const FileCheck = createSolarIcon('FileCheck', (sec) => (
  <>
    <path d={DOC_HULL} />
    <path opacity={sec} d="M8 8.5H15" />
    <path d="M8.8 14.8L10.9 16.9L15.4 12.2" />
  </>
));

export const FileEdit = createSolarIcon('FileEdit', (sec) => (
  <>
    <path opacity={sec} d="M20.5 12V10C20.5 6.23 20.5 4.34 19.33 3.17C18.16 2 16.27 2 12.5 2H10.5C6.73 2 4.84 2 3.67 3.17C2.5 4.34 2.5 6.23 2.5 10V14C2.5 17.77 2.5 19.66 3.67 20.83C4.84 22 6.73 22 10.5 22H11.5" />
    <path opacity={sec} d="M7.5 8.5H14.5M7.5 12.5H11.5" />
    <path d="M18.6 13.8L19.9 15.1C20.5 15.7 20.5 16.7 19.9 17.3L15.7 21.5L13 22L13.5 19.3L17.7 15.1C18.3 14.5 18 14.4 18.6 13.8Z" />
  </>
));

export const ShieldCheck = createSolarIcon('ShieldCheck', (sec) => (
  <>
    <path
      opacity={sec}
      d="M3.5 9.8V6.9C3.5 5.88 4.17 4.98 5.15 4.68L10.95 2.9C11.63 2.69 12.37 2.69 13.05 2.9L18.85 4.68C19.83 4.98 20.5 5.88 20.5 6.9V9.8C20.5 15.32 16.88 19.47 12.78 21.22C12.28 21.43 11.72 21.43 11.22 21.22C7.12 19.47 3.5 15.32 3.5 9.8Z"
    />
    <path d="M9 11.8L11.1 13.9L15.3 9.5" />
  </>
));

export const Award = createSolarIcon('Award', (sec) => (
  <>
    <circle cx="12" cy="9.5" r="6.5" />
    <path opacity={sec} d="M8.5 15L7 21.5L12 19.2L17 21.5L15.5 15" />
  </>
));

export const Lock = createSolarIcon('Lock', (sec) => (
  <>
    <path d="M4 15C4 12.17 4 10.76 4.88 9.88C5.76 9 7.17 9 10 9H14C16.83 9 18.24 9 19.12 9.88C20 10.76 20 12.17 20 15C20 17.83 20 19.24 19.12 20.12C18.24 21 16.83 21 14 21H10C7.17 21 5.76 21 4.88 20.12C4 19.24 4 17.83 4 15Z" />
    <path opacity={sec} d="M8 9V6.5C8 4.29 9.79 2.5 12 2.5C14.21 2.5 16 4.29 16 6.5V9" />
    <circle cx="12" cy="15" r="1.25" />
  </>
));

export const AlertCircle = createSolarIcon('AlertCircle', (sec) => (
  <>
    <path opacity={sec} d={SQUIRCLE_2_22} />
    <path d="M12 7.5V13" />
    <circle cx="12" cy="16.25" r="0.75" fill="currentColor" />
  </>
));

export const Info = createSolarIcon('Info', (sec) => (
  <>
    <path opacity={sec} d={SQUIRCLE_2_22} />
    <path d="M12 16.5V11.5" />
    <circle cx="12" cy="8" r="0.75" fill="currentColor" />
  </>
));

/* ============================================================================
 * 7. FAVORITES, VISIBILITY, COMMUNICATION & MEDIA
 * ========================================================================== */

export const Heart = createSolarIcon('Heart', () => (
  <path d="M2 9.14C2 14 6.02 16.59 8.96 18.91C10 19.73 11 20.5 12 20.5C13 20.5 14 19.73 15.04 18.91C17.98 16.59 22 14 22 9.14C22 4.27 16.5 0.83 12 5.5C7.5 0.83 2 4.27 2 9.14Z" />
));

export const Star = createSolarIcon('Star', () => (
  <path d="M11.1 3.51C11.47 2.83 12.53 2.83 12.9 3.51L15.17 7.67C15.32 7.94 15.58 8.13 15.89 8.19L20.55 9.05C21.31 9.19 21.62 10.12 21.08 10.68L17.81 14.08C17.6 14.3 17.5 14.61 17.54 14.91L18.17 19.6C18.27 20.37 17.48 20.95 16.78 20.61L12.46 18.54C12.17 18.4 11.83 18.4 11.54 18.54L7.22 20.61C6.52 20.95 5.73 20.37 5.83 19.6L6.46 14.91C6.5 14.61 6.4 14.3 6.19 14.08L2.92 10.68C2.38 10.12 2.69 9.19 3.45 9.05L8.11 8.19C8.42 8.13 8.68 7.94 8.83 7.67L11.1 3.51Z" />
));

export const Bookmark = createSolarIcon('Bookmark', () => (
  <path d="M5 8C5 5.17 5 3.76 5.88 2.88C6.76 2 8.17 2 11 2H13C15.83 2 17.24 2 18.12 2.88C19 3.76 19 5.17 19 8V19.2C19 20.88 19 21.72 18.44 22.02C17.88 22.32 17.17 21.82 15.76 20.82L13.15 18.97C12.47 18.49 12.13 18.25 11.75 18.25C11.37 18.25 11.03 18.49 10.35 18.97L8.24 20.82C6.83 21.82 6.12 22.32 5.56 22.02C5 21.72 5 20.88 5 19.2V8Z" />
));

export const BookmarkCheck = createSolarIcon('BookmarkCheck', (sec) => (
  <>
    <path opacity={sec} d="M5 8C5 5.17 5 3.76 5.88 2.88C6.76 2 8.17 2 11 2H13C15.83 2 17.24 2 18.12 2.88C19 3.76 19 5.17 19 8V19.2C19 20.88 19 21.72 18.44 22.02C17.88 22.32 17.17 21.82 15.76 20.82L13.15 18.97C12.47 18.49 12.13 18.25 11.75 18.25C11.37 18.25 11.03 18.49 10.35 18.97L8.24 20.82C6.83 21.82 6.12 22.32 5.56 22.02C5 21.72 5 20.88 5 19.2V8Z" />
    <path d="M9.2 10.5L11.2 12.5L15 8.6" />
  </>
));

export const Eye = createSolarIcon('Eye', (sec) => (
  <>
    <path d="M2.4 12.72C1.87 12.01 1.87 11.99 2.4 11.28C4.14 8.95 7.49 5.5 12 5.5C16.51 5.5 19.86 8.95 21.6 11.28C22.13 11.99 22.13 12.01 21.6 12.72C19.86 15.05 16.51 18.5 12 18.5C7.49 18.5 4.14 15.05 2.4 12.72Z" />
    <circle opacity={sec} cx="12" cy="12" r="3.25" />
  </>
));

export const EyeSlash = createSolarIcon('EyeSlash', (sec) => (
  <>
    <path opacity={sec} d="M4.5 8.7C3.48 9.65 2.75 10.65 2.3 11.35C1.9 11.98 1.9 12.02 2.3 12.65C4.05 15.05 7.45 18.5 12 18.5C13.95 18.5 15.69 17.87 17.18 16.95M9.5 5.82C10.3 5.61 11.13 5.5 12 5.5C16.55 5.5 19.95 8.95 21.7 11.35C22.1 11.98 22.1 12.02 21.7 12.65C21.18 13.39 20.38 14.37 19.35 15.27" />
    <path d="M3 3L21 21" />
    <path opacity={sec} d="M9.88 9.88C9.34 10.42 9 11.17 9 12C9 13.66 10.34 15 12 15C12.83 15 13.58 14.66 14.12 14.12" />
  </>
));

export const Chat = createSolarIcon('Chat', (sec) => (
  <>
    <path d="M12 21C16.97 21 21 16.97 21 12C21 7.03 16.97 3 12 3C7.03 3 3 7.03 3 12C3 13.48 3.36 14.88 4 16.11L3.15 19.72C2.98 20.43 3.57 21.02 4.28 20.85L7.89 20C9.12 20.64 10.52 21 12 21Z" />
    <path opacity={sec} d="M8.5 10.5H15.5M8.5 14H13" />
  </>
));

export const Telegram = createSolarIcon('Telegram', (sec) => (
  <>
    <path d="M19.86 3.54L3.63 9.79C2.46 10.24 2.49 11.91 3.68 12.31L8.92 14.08L10.69 19.32C11.09 20.51 12.76 20.54 13.21 19.37L19.46 3.14" transform="translate(0 0.4)" />
    <path opacity={sec} d="M9.1 14.3L15.5 8.5" />
  </>
));

export const Phone = createSolarIcon('Phone', () => (
  <path d="M15.56 14.54L15.1 15C15.1 15 14.02 16.08 11.06 13.12C8.1 10.16 9.18 9.08 9.18 9.08L9.47 8.79C10.18 8.08 10.25 6.95 9.63 6.13L8.37 4.44C7.61 3.42 6.13 3.29 5.23 4.19L3.66 5.76C3.23 6.19 2.94 6.75 3 7.39C3.09 8.98 3.81 12.39 7.81 16.39C12.06 20.64 16.05 20.82 17.61 20.67C18.13 20.62 18.58 20.31 18.95 19.94L20.37 18.52C21.33 17.56 21.06 15.92 19.85 15.26L17.94 14.22C17.14 13.78 16.18 13.92 15.56 14.54Z" />
));

export const Mail = createSolarIcon('Mail', (sec) => (
  <>
    <path d="M2 12C2 8.23 2 6.34 3.17 5.17C4.34 4 6.23 4 10 4H14C17.77 4 19.66 4 20.83 5.17C22 6.34 22 8.23 22 12C22 15.77 22 17.66 20.83 18.83C19.66 20 17.77 20 14 20H10C6.23 20 4.34 20 3.17 18.83C2 17.66 2 15.77 2 12Z" />
    <path opacity={sec} d="M6 8.5L10.3 12.08C11.29 12.91 12.71 12.91 13.7 12.08L18 8.5" />
  </>
));

export const MapPin = createSolarIcon('MapPin', (sec) => (
  <>
    <path d="M4.5 10.14C4.5 6.02 7.86 2.75 12 2.75C16.14 2.75 19.5 6.02 19.5 10.14C19.5 14.32 16.82 18.88 13.34 20.82C12.51 21.28 11.49 21.28 10.66 20.82C7.18 18.88 4.5 14.32 4.5 10.14Z" />
    <circle opacity={sec} cx="12" cy="10" r="2.75" />
  </>
));

export const Globe = createSolarIcon('Globe', (sec) => (
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path opacity={sec} d="M2.8 12H21.2M12 2.5C14.7 5.1 16.2 8.45 16.2 12C16.2 15.55 14.7 18.9 12 21.5C9.3 18.9 7.8 15.55 7.8 12C7.8 8.45 9.3 5.1 12 2.5Z" />
  </>
));

export const Play = createSolarIcon('Play', () => (
  <path d="M18.9 10.37C20.37 11.22 20.37 12.78 18.9 13.63L8.85 19.44C7.38 20.29 5.5 19.51 5.5 17.81V6.19C5.5 4.49 7.38 3.71 8.85 4.56L18.9 10.37Z" />
));

export const PlayCircle = createSolarIcon('PlayCircle', (sec) => (
  <>
    <circle opacity={sec} cx="12" cy="12" r="9.5" />
    <path d="M15.4 11.13C16.13 11.55 16.13 12.45 15.4 12.87L10.75 15.56C10.02 15.98 9.1 15.53 9.1 14.69V9.31C9.1 8.47 10.02 8.02 10.75 8.44L15.4 11.13Z" />
  </>
));

export const Video = createSolarIcon('Video', (sec) => (
  <>
    <path d="M2.5 12C2.5 8.46 2.5 6.7 3.6 5.6C4.7 4.5 6.46 4.5 10 4.5H11.5C15.04 4.5 16.8 4.5 17.9 5.6C19 6.7 19 8.46 19 12C19 15.54 19 17.3 17.9 18.4C16.8 19.5 15.04 19.5 11.5 19.5H10C6.46 19.5 4.7 19.5 3.6 18.4C2.5 17.3 2.5 15.54 2.5 12Z" />
    <path opacity={sec} d="M19 9.8L20.8 8.5C21.46 8.03 22.3 8.5 22.3 9.31V14.69C22.3 15.5 21.46 15.97 20.8 15.5L19 14.2" />
  </>
));

export const Mic = createSolarIcon('Mic', (sec) => (
  <>
    <rect x="8.5" y="2.5" width="7" height="11.5" rx="3.5" />
    <path opacity={sec} d="M5.5 11C5.5 14.59 8.41 17.5 12 17.5C15.59 17.5 18.5 14.59 18.5 11M12 17.5V21.5M9 21.5H15" />
  </>
));

export const Headphones = createSolarIcon('Headphones', (sec) => (
  <>
    <path d="M3.5 14V12C3.5 7.31 7.31 3.5 12 3.5C16.69 3.5 20.5 7.31 20.5 12V14" />
    <rect opacity={sec} x="2.5" y="13.5" width="4" height="6.5" rx="2" />
    <rect opacity={sec} x="17.5" y="13.5" width="4" height="6.5" rx="2" />
  </>
));

/* ============================================================================
 * 8. DEVICES, B2B FINANCE & USERS (Smartphone / Monitor / QrCode / Tag / Users)
 * ========================================================================== */

export const Smartphone = createSolarIcon('Smartphone', (sec) => (
  <>
    <path d="M6 8C6 5.17 6 3.76 6.88 2.88C7.76 2 9.17 2 12 2C14.83 2 16.24 2 17.12 2.88C18 3.76 18 5.17 18 8V16C18 18.83 18 20.24 17.12 21.12C16.24 22 14.83 22 12 22C9.17 22 7.76 22 6.88 21.12C6 20.24 6 18.83 6 16V8Z" />
    <path opacity={sec} d="M10.25 18.75H13.75" />
  </>
));

export const Monitor = createSolarIcon('Monitor', (sec) => (
  <>
    <path d="M2 10.5C2 7.2 2 5.55 3.03 4.53C4.05 3.5 5.7 3.5 9 3.5H15C18.3 3.5 19.95 3.5 20.97 4.53C22 5.55 22 7.2 22 10.5V12C22 15.3 22 16.95 20.97 17.97C19.95 19 18.3 19 15 19H9C5.7 19 4.05 19 3.03 17.97C2 16.95 2 15.3 2 12V10.5Z" />
    <path opacity={sec} d="M8.5 21.5H15.5M12 19V21.5" />
  </>
));

export const QrCode = createSolarIcon('QrCode', (sec) => (
  <>
    <rect x="3" y="3" width="7" height="7" rx="2" />
    <rect x="14" y="3" width="7" height="7" rx="2" />
    <rect x="3" y="14" width="7" height="7" rx="2" />
    <path opacity={sec} d="M14 14H17V17H14V14ZM17 17H21V21H17V17ZM14 21H15M21 14V15" />
  </>
));

export const Tag = createSolarIcon('Tag', (sec) => (
  <>
    <path d="M3.5 9.2V5.8C3.5 4.53 4.53 3.5 5.8 3.5H9.2C9.81 3.5 10.4 3.74 10.83 4.17L19.53 12.87C20.82 14.16 20.82 16.26 19.53 17.55L17.55 19.53C16.26 20.82 14.16 20.82 12.87 19.53L4.17 10.83C3.74 10.4 3.5 9.81 3.5 9.2Z" />
    <circle opacity={sec} cx="7.5" cy="7.5" r="1.25" />
  </>
));

export const Percent = createSolarIcon('Percent', (sec) => (
  <>
    <path d="M18.5 5.5L5.5 18.5" />
    <circle opacity={sec} cx="7.25" cy="7.25" r="2.25" />
    <circle opacity={sec} cx="16.75" cy="16.75" r="2.25" />
  </>
));

export const Wallet = createSolarIcon('Wallet', (sec) => (
  <>
    <path d="M3 11C3 7.7 3 6.05 4.03 5.03C5.05 4 6.7 4 10 4H15C18.3 4 19.95 4 20.97 5.03C22 6.05 22 7.7 22 11V14C22 17.3 22 18.95 20.97 19.97C19.95 21 18.3 21 15 21H10C6.7 21 5.05 21 4.03 19.97C3 18.95 3 17.3 3 14V11Z" />
    <path opacity={sec} d="M22 10H17.5C16.12 10 15 11.12 15 12.5C15 13.88 16.12 15 17.5 15H22" />
  </>
));

export const Calculator = createSolarIcon('Calculator', (sec) => (
  <>
    <path d={DOC_HULL} />
    <rect opacity={sec} x="7" y="6" width="10" height="3.5" rx="1.2" />
    <path opacity={sec} d="M7.5 13.5H9.5M14.5 13.5H16.5M7.5 17H9.5M14.5 17H16.5" />
  </>
));

export const User = createSolarIcon('User', (sec) => (
  <>
    <circle cx="12" cy="7.5" r="3.75" />
    <path opacity={sec} d="M4.5 18.5C4.5 15.46 7.86 13.5 12 13.5C16.14 13.5 19.5 15.46 19.5 18.5C19.5 20.1 17.8 21 12 21C6.2 21 4.5 20.1 4.5 18.5Z" />
  </>
));

export const Users = createSolarIcon('Users', (sec) => (
  <>
    <circle cx="9.5" cy="7.5" r="3.5" />
    <path opacity={sec} d="M15.5 4.5C17.16 4.5 18.5 5.84 18.5 7.5C18.5 9.16 17.16 10.5 15.5 10.5" />
    <path d="M3 18.2C3 15.4 5.91 13.5 9.5 13.5C13.09 13.5 16 15.4 16 18.2C16 19.7 14.5 20.5 9.5 20.5C4.5 20.5 3 19.7 3 18.2Z" />
    <path opacity={sec} d="M17.5 13.8C19.6 14.35 21 15.75 21 17.6C21 18.7 20.1 19.4 18 19.7" />
  </>
));

export const Maximize = createSolarIcon('Maximize', () => (
  <>
    <path d="M14.5 3.5H20.5V9.5M20.5 3.5L14 10" />
    <path d="M9.5 20.5H3.5V14.5M3.5 20.5L10 14" />
  </>
));

export const ZoomIn = createSolarIcon('ZoomIn', (sec) => (
  <>
    <circle cx="11.5" cy="11.5" r="8.5" />
    <path opacity={sec} d="M18 18L21.5 21.5" />
    <path d="M11.5 8.5V14.5M8.5 11.5H14.5" />
  </>
));

export const Cpu = createSolarIcon('Cpu', (sec) => (
  <>
    <rect x="5" y="5" width="14" height="14" rx="4" />
    <rect opacity={sec} x="9" y="9" width="6" height="6" rx="1.5" />
    <path opacity={sec} d="M9 2.5V5M15 2.5V5M9 19V21.5M15 19V21.5M2.5 9H5M2.5 15H5M19 9H21.5M19 15H21.5" />
  </>
));

export const Loader = createSolarIcon('Loader', (sec) => (
  <>
    <path opacity={sec} d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 17.25 6.75 21.5 12 21.5C17.25 21.5 21.5 17.25 21.5 12" />
    <path d="M21.5 12C21.5 6.75 17.25 2.5 12 2.5" />
  </>
));

/* ============================================================================
 * 9. LUCIDE-COMPATIBLE ALIASES (1-line drop-in swap for zero `lucide-react`)
 * ========================================================================== */

export const LayoutGrid = Dashboard;
export const LayoutDashboard = Dashboard;
export const LayoutList = List;
export const Boxes = Box;
export const PackageOpen = Box;
export const Wand2 = Magic;
export const Share2 = Share;
export const Building2 = Building;
export const Store = Building;
export const ShoppingCart = Cart;
export const ShoppingBag = Bag;
export const CheckCircle2 = CheckCircle;
export const CheckSquare = CheckCircle;
export const Square = Grid;
export const Circle = Clock;
export const History = Clock;
export const Timer = Clock;
export const File = Document;
export const FileCheck2 = FileCheck;
export const FileSpreadsheet = Table;
export const FileDown = Download;
export const Clipboard = Document;
export const ClipboardCheck = FileCheck;
export const Folder = Box;
export const FolderOpen = Box;
export const X = Close;
export const XCircle = Close;
export const Trash2 = Trash;
export const Send = Telegram;
export const MessageSquare = Chat;
export const MessageCircle = Chat;
export const PhoneCall = Phone;
export const Map = Globe;
export const Navigation = Telegram;
export const Compass = Globe;
export const Volume2 = Headphones;
export const EyeOff = EyeSlash;
export const Shield = ShieldCheck;
export const BadgeCheck = ShieldCheck;
export const Unlock = Lock;
export const Tablet = Smartphone;
export const RefreshCw = Refresh;
export const Loader2 = Loader;
export const ListFilter = Filter;
export const Table2 = Table;
export const Columns = Split;
export const SlidersHorizontal = Sliders;
export const Settings = Sliders;
export const Settings2 = Sliders;
export const Maximize2 = Maximize;
export const Minimize2 = Maximize;
export const ZoomOut = Search;
export const Move = Maximize;
export const PenTool = Pen;
export const Pencil = Pen;
export const Edit = Pen;
export const Edit2 = Pen;
export const Edit3 = Pen;
export const Palette = Swatch;
export const SwatchBook = Swatch;
export const AlertTriangle = AlertCircle;
export const HelpCircle = Info;
export const Bell = AlertCircle;
export const Moon = Sun;
export const CreditCard = Wallet;
export const TrendingUp = ArrowUpRight;
export const BarChart3 = Dashboard;
export const UserCheck = Users;
export const PanelLeftClose = PanelLeft;
export const PanelLeftOpen = PanelLeft;
export const Link = Share;
export const Link2 = Share;
export const Youtube = PlayCircle;
export const Vk = Chat;
export const Zap = Sparkles;

export const SOLAR_ICONS = {
  Dashboard,
  LayoutGrid,
  LayoutDashboard,
  Layers,
  Box,
  Package,
  PackageCheck,
  Magic,
  Sparkles,
  Share,
  ExternalLink,
  Factory,
  Building,
  Building2,
  Home,
  Search,
  Command,
  Cart,
  ShoppingCart,
  Bag,
  ShoppingBag,
  Heart,
  Star,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle,
  CheckCircle2,
  Clock,
  Calendar,
  Document,
  FileText,
  FileCheck,
  FileCheck2,
  FileEdit,
  Download,
  Upload,
  Paperclip,
  Plus,
  PlusCircle,
  Minus,
  MinusCircle,
  Close,
  X,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  ArrowDownRight,
  ArrowUpDown,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Trash,
  Trash2,
  Chat,
  MessageSquare,
  MessageCircle,
  Telegram,
  Send,
  Phone,
  Mail,
  MapPin,
  Globe,
  Play,
  PlayCircle,
  Video,
  Mic,
  Headphones,
  Eye,
  EyeSlash,
  EyeOff,
  ShieldCheck,
  Award,
  Lock,
  Truck,
  Smartphone,
  Monitor,
  QrCode,
  Refresh,
  RefreshCw,
  RotateCcw,
  Filter,
  ListFilter,
  Table,
  Table2,
  Grid,
  Split,
  List,
  Menu,
  MoreHorizontal,
  MoreVertical,
  PanelLeft,
  Sliders,
  SlidersHorizontal,
  Camera,
  Image,
  Pen,
  PenTool,
  Pencil,
  Ruler,
  Swatch,
  SwatchBook,
  FlipHorizontal,
  Sun,
  Tag,
  Percent,
  Wallet,
  Calculator,
  Copy,
  AlertCircle,
  Info,
  User,
  Users,
  Armchair,
  Sofa,
  Maximize,
  ZoomIn,
  Cpu,
  Loader,
  Loader2,
};

export function SolarIcon({ name, ...props }) {
  const IconComp = SOLAR_ICONS[name] || Box;
  return <IconComp {...props} />;
}

export default SOLAR_ICONS;
