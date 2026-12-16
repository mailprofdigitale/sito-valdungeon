// Parser CSV minimo (RFC 4180): virgolette, virgolette raddoppiate, a capo nelle celle.
export function parseCsv(testo) {
  const righe = [];
  let riga = [];
  let cella = '';
  let tra = false;
  for (let i = 0; i < testo.length; i += 1) {
    const c = testo[i];
    if (tra) {
      if (c === '"' && testo[i + 1] === '"') {
        cella += '"';
        i += 1;
      } else if (c === '"') {
        tra = false;
      } else {
        cella += c;
      }
    } else if (c === '"') {
      tra = true;
    } else if (c === ',') {
      riga.push(cella);
      cella = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && testo[i + 1] === '\n') i += 1;
      righe.push([...riga, cella]);
      riga = [];
      cella = '';
    } else {
      cella += c;
    }
  }
  if (cella !== '' || riga.length > 0) righe.push([...riga, cella]);
  return righe;
}
