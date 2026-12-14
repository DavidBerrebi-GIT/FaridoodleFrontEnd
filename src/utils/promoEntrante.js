

export function enXA(promoEntrante) {
    
  const delta = new Date().getFullYear() - promoEntrante;
  return delta + 1 + "A";
}
  