import { APP_URL } from '../lib/shareApp'

/*
 * A QR code of APP_URL, drawn once so it works offline and needs no package. If the address
 * changes, make a new one: any QR generator, one unit per square, with a 4-unit white margin.
 */
const SIZE = 37
const SQUARES =
  'M4 4h7v1h-7zM12 4h1v1h-1zM19 4h2v1h-2zM22 4h1v1h-1zM26 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h2v1h-2zM15 5h1v1h-1zM20 5h2v1h-2zM23 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM19 6h2v1h-2zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h3v1h-3zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM16 7h1v1h-1zM20 7h2v1h-2zM23 7h2v1h-2zM26 7h1v1h-1zM28 7h3v1h-3zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h2v1h-2zM16 8h1v1h-1zM18 8h4v1h-4zM23 8h1v1h-1zM26 8h1v1h-1zM28 8h3v1h-3zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM14 9h1v1h-1zM19 9h3v1h-3zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h7v1h-7zM13 11h1v1h-1zM15 11h1v1h-1zM17 11h1v1h-1zM19 11h2v1h-2zM22 11h1v1h-1zM24 11h1v1h-1zM4 12h1v1h-1zM7 12h7v1h-7zM16 12h2v1h-2zM21 12h5v1h-5zM28 12h1v1h-1zM30 12h3v1h-3zM5 13h1v1h-1zM8 13h2v1h-2zM16 13h2v1h-2zM20 13h4v1h-4zM27 13h2v1h-2zM30 13h2v1h-2zM8 14h1v1h-1zM10 14h1v1h-1zM13 14h2v1h-2zM16 14h2v1h-2zM19 14h2v1h-2zM24 14h1v1h-1zM28 14h1v1h-1zM30 14h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM13 15h1v1h-1zM16 15h2v1h-2zM20 15h7v1h-7zM29 15h1v1h-1zM32 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h6v1h-6zM15 16h3v1h-3zM19 16h2v1h-2zM23 16h2v1h-2zM26 16h2v1h-2zM32 16h1v1h-1zM4 17h1v1h-1zM6 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM17 17h2v1h-2zM20 17h1v1h-1zM22 17h1v1h-1zM26 17h7v1h-7zM5 18h2v1h-2zM8 18h1v1h-1zM10 18h1v1h-1zM15 18h1v1h-1zM17 18h1v1h-1zM20 18h4v1h-4zM26 18h3v1h-3zM30 18h1v1h-1zM32 18h1v1h-1zM4 19h3v1h-3zM8 19h2v1h-2zM12 19h1v1h-1zM15 19h1v1h-1zM19 19h1v1h-1zM24 19h1v1h-1zM26 19h2v1h-2zM30 19h1v1h-1zM32 19h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h3v1h-3zM18 20h1v1h-1zM20 20h1v1h-1zM27 20h1v1h-1zM29 20h1v1h-1zM4 21h3v1h-3zM8 21h1v1h-1zM11 21h2v1h-2zM14 21h2v1h-2zM17 21h2v1h-2zM20 21h6v1h-6zM27 21h2v1h-2zM30 21h2v1h-2zM4 22h2v1h-2zM9 22h3v1h-3zM13 22h1v1h-1zM16 22h1v1h-1zM19 22h1v1h-1zM22 22h5v1h-5zM28 22h2v1h-2zM32 22h1v1h-1zM4 23h2v1h-2zM8 23h1v1h-1zM11 23h1v1h-1zM13 23h3v1h-3zM18 23h1v1h-1zM23 23h4v1h-4zM29 23h2v1h-2zM4 24h2v1h-2zM7 24h5v1h-5zM13 24h19v1h-19zM12 25h1v1h-1zM14 25h1v1h-1zM18 25h1v1h-1zM21 25h4v1h-4zM28 25h2v1h-2zM4 26h7v1h-7zM12 26h1v1h-1zM15 26h2v1h-2zM18 26h1v1h-1zM23 26h2v1h-2zM26 26h1v1h-1zM28 26h2v1h-2zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h3v1h-3zM16 27h1v1h-1zM18 27h2v1h-2zM21 27h1v1h-1zM23 27h2v1h-2zM28 27h1v1h-1zM32 27h1v1h-1zM4 28h1v1h-1zM6 28h3v1h-3zM10 28h1v1h-1zM12 28h3v1h-3zM17 28h2v1h-2zM21 28h9v1h-9zM4 29h1v1h-1zM6 29h3v1h-3zM10 29h1v1h-1zM12 29h2v1h-2zM16 29h1v1h-1zM21 29h2v1h-2zM24 29h1v1h-1zM27 29h1v1h-1zM31 29h1v1h-1zM4 30h1v1h-1zM6 30h3v1h-3zM10 30h1v1h-1zM13 30h5v1h-5zM19 30h1v1h-1zM21 30h1v1h-1zM23 30h1v1h-1zM25 30h1v1h-1zM27 30h2v1h-2zM30 30h3v1h-3zM4 31h1v1h-1zM10 31h1v1h-1zM13 31h1v1h-1zM16 31h1v1h-1zM18 31h1v1h-1zM20 31h3v1h-3zM25 31h1v1h-1zM27 31h4v1h-4zM32 31h1v1h-1zM4 32h7v1h-7zM12 32h8v1h-8zM21 32h1v1h-1zM23 32h4v1h-4z'

export function AppQrCode() {
  return (
    <svg className="qr" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`QR code for ${APP_URL}`} shapeRendering="crispEdges">
      <rect width={SIZE} height={SIZE} fill="#fff" />
      <path d={SQUARES} fill="#000" />
    </svg>
  )
}
