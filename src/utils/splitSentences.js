const protectedAbbreviations = [["B.Tech", "B§Tech§"]]

export function splitSentences(text) {
  const protectedText = protectedAbbreviations.reduce(
    (value, [abbreviation, placeholder]) => value.replaceAll(abbreviation, placeholder),
    text,
  )
  const sentences = protectedText.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g) || [protectedText]

  return sentences.map((sentence) => protectedAbbreviations.reduce(
    (value, [abbreviation, placeholder]) => value.replaceAll(placeholder, abbreviation),
    sentence,
  ))
}
