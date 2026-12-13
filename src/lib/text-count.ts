export function countText(text: string) {
  let characters = 0
  let nonWhitespace = 0
  let words = 0
  let inWord = false
  for (const character of text) {
    characters++
    if (/\s/u.test(character)) {
      inWord = false
    } else {
      nonWhitespace++
      if (!inWord) words++
      inWord = true
    }
  }
  return [characters, nonWhitespace, words] as const
}
