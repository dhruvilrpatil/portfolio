export const letters = {
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  M: ['10001', '11011', '10101', '10001', '10001', '10001', '10001'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  D: ['11110', '01001', '01001', '01001', '01001', '01001', '11110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  A: ['00100', '01010', '10001', '10001', '11111', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
}

function Matrix({ rows }) {
  const columns = rows[0].length
  return (
    <span className="matrix" style={{ '--columns': columns, '--rows': rows.length }}>
      {rows.map((row, y) =>
        [...row].map((pixel, x) => {
          if (pixel === '0') return null
          return (
            <i
              key={y * columns + x}
              style={{
                gridArea: `${y + 1} / ${x + 1}`,
                '--delay': `${(y * 13 + x * 19) % 11 * 20}ms`,
              }}
            />
          )
        }),
      )}
    </span>
  )
}

export function PixelWord({ text }) {
  return (
    <span className="pixel-word" aria-hidden="true">
      {[...text].map((letter, index) => (
        <Matrix key={index} rows={letters[letter]} />
      ))}
    </span>
  )
}

export function CoffeeLink({ email }) {
  return (
    <a
      className="coffee-link"
      href={`mailto:${email}?subject=Coffee%20chat`}
      aria-label="Buy me a coffee by email"
    >
      <img src="/images/full-animation.gif" alt="" width="800" height="800" />
      <span className="coffee-label">Buy me<br />a coffee</span>
    </a>
  )
}
