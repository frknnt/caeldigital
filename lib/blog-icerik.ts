/* Blog yazısı metnini sayfa bloklarına ayırır. Blog sayfası ve admin panelindeki önizleme aynı kuralı kullanır. */

export type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Soru = { soru: string; cevap: string[] };

/* Yazı metnini bloklara ayırır. Admin panelinden gelen metinlerde ara başlıklar
   çoğu zaman işaretsiz, tek başına duran kısa satırlardır; bunlar başlık sayılır.
   "Sık Sorulan Sorular" başlığından sonrası metinden ayrılıp soru-cevap olarak döner. */
const normalize = (s: string) =>
  s.toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export const baslikMi = (line: string) =>
  line.length <= 90 && !/[.,;:!…]$/.test(line) && !line.startsWith("- ");

export function parseContent(content: string, title: string) {
  const blocks: ContentBlock[] = [];
  const sorular: Soru[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let sssBolumu = false;

  const metneEkle = (text: string) => {
    if (sssBolumu && sorular.length) sorular[sorular.length - 1].cevap.push(text);
    else if (!sssBolumu) blocks.push({ type: "p", text });
  };

  const flushParagraph = () => {
    if (paragraph.length) {
      metneEkle(paragraph.join(" ").trim());
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length) {
      if (sssBolumu) listItems.forEach((item) => metneEkle(item));
      else blocks.push({ type: "ul", items: listItems });
      listItems = [];
    }
  };

  const lines = content.split("\n").map((l) => l.trim());

  lines.forEach((line, i) => {
    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    // Metnin başında tekrar eden yazı başlığı atlanır
    if (!blocks.length && !paragraph.length && normalize(line) === normalize(title)) return;

    const isaretli = line.match(/^(#{2,3})\s+(.*)$/);
    const sade = isaretli ? isaretli[2].trim() : line;

    if (/^sık sorulan sorular$/i.test(normalize(sade))) {
      flushParagraph();
      flushList();
      sssBolumu = true;
      return;
    }

    if (sssBolumu && /^\d+[.)]\s+/.test(sade) && sade.endsWith("?")) {
      flushParagraph();
      flushList();
      sorular.push({ soru: sade.replace(/^\d+[.)]\s+/, ""), cevap: [] });
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2).trim());
      return;
    }

    // Tek başına duran (öncesi ve sonrası boş satır ya da paragraf başı) kısa satır başlıktır
    const tekBasina = !paragraph.length && !sssBolumu;
    if (isaretli || (tekBasina && baslikMi(line) && lines[i + 1] !== undefined)) {
      flushList();
      blocks.push({ type: isaretli?.[1] === "###" ? "h3" : "h2", text: sade });
      return;
    }

    paragraph.push(line);
  });

  flushParagraph();
  flushList();

  return { blocks, sorular: sorular.filter((s) => s.cevap.length) };
}
