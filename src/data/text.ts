// Splits a long review into short paragraphs of about three sentences each, so a
// pick card reads as a few scannable blocks instead of one wall of text.
export function toParagraphs(text: string, perParagraph = 3): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s+[A-Z"(]|\s*$)/g) ?? [text];
  const out: string[] = [];
  for (let i = 0; i < sentences.length; i += perParagraph) {
    out.push(sentences.slice(i, i + perParagraph).join('').trim());
  }
  const joined = out.join(' ').replace(/\s+/g, ' ');
  // Never drop text: if the split lost anything, fall back to the original.
  return joined.length >= text.replace(/\s+/g, ' ').trim().length - 2 ? out : [text];
}
