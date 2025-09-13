
export function randomArray(length, min = 0, max = 100) {
  const arr = [];

  for (let i = 0; i < length; i++) {
    arr.push(randomNumber(min,max));
  }
  return arr;
}

export function randomNumber(min, max) {
  return Math.floor(Math.random() * (max + 1 - min) + min);
}