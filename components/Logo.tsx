/** RONDOH: both letters O are rings, dipped in the site's five glaze colors. */
const Ring = ({ glaze, icing, bits, turn }: { glaze: string; icing: string; bits: string[]; turn: number }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><g transform={`rotate(${turn} 50 50)`}>
    <circle cx="50" cy="50" r="33" fill="none" stroke="#E39A43" strokeWidth="32" />
    <path d="M50 4C63 3 72 8 80 15S96 34 95 47s-1 22-10 32-20 16-33 16-24-3-33-12S5 64 5 51s4-23 13-33S38 4 50 4Zm0 29a17 17 0 1 0 0 34 17 17 0 0 0 0-34Z" fill={glaze} fillRule="evenodd" />
    <path d="M22 33c5-9 13-14 23-15" stroke="#fff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" fill="none" />
    {[[70, 22, 30], [83, 43, 100], [77, 69, 40], [54, 83, 120], [29, 75, 20], [16, 55, 80]].map(([x, y, r], i) => <rect key={i} x={x - 6} y={y - 2.6} width="12" height="5.2" rx="2.6" fill={bits[i % bits.length]} transform={`rotate(${r} ${x} ${y})`} />)}
    <circle cx="50" cy="50" r="17.500" fill="none" stroke={icing} strokeWidth="1.500" strokeOpacity=".5" />
  </g></svg>
);
export default function Logo() {
  return <span className="logo" role="img" aria-label="Rondoh"><i>R</i><Ring glaze="#FF3F7D" icing="#fff" bits={['#fff', '#FFC400', '#A6C95C']} turn={0} /><i>ND</i><Ring glaze="#4A22C4" icing="#fff" bits={['#FFC400', '#FF8DB4', '#A6C95C']} turn={60} /><i>H</i></span>;
}
