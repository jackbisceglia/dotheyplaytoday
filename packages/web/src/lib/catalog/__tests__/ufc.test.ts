import { describe, expect, it } from "vitest";
import { Schema } from "effect";
import { Subject } from "@dtpt/core/modules/subjects/schema";
import { all } from "@dtpt/core/modules/mma/__tests__/fixtures";
import { ufcCollection } from "@dtpt/data/mma/ufc/index";
import {
  loadTransliteration,
  needsTransliteration,
  searchKey,
} from "../../search.js";
import { getVisibleUfcFighters } from "../ufc.js";
import { getSubjectAbbreviation } from "../index.js";

const fighter = (suffix: string, display: string, p4p: number | null) =>
  Schema.decodeUnknownSync(Subject)({
    id: `10000000-0000-4000-8000-0000000000${suffix}`,
    _tag: "mma_fighter",
    details: { _tag: "mma_fighter", league: { id: "ufc" }, display, p4p },
  });
const first = fighter("11", "Zed Ranked", 1);
const second = fighter("12", "Alpha Ranked", 2);
const eleventh = fighter("13", "Other Ranked", 11);
const fifteenth = fighter("20", "Last Ranked", 15);
const unranked = fighter("14", "Brendan Allen", null);
const woman = fighter("15", "Natalia Silva", null);
const subjects = [second, unranked, all, fifteenth, eleventh, first, woman];

describe("UFC fighter browsing", () => {
  it("shows only the top 15 in rank order for empty or whitespace search", () => {
    expect(getVisibleUfcFighters(subjects, "")).toEqual([
      first,
      second,
      eleventh,
      fifteenth,
    ]);
    expect(getVisibleUfcFighters(subjects, "   ")).toEqual([
      first,
      second,
      eleventh,
      fifteenth,
    ]);
    expect(getVisibleUfcFighters(subjects, " ’- ")).toEqual([
      first,
      second,
      eleventh,
      fifteenth,
    ]);
  });
  it.each([
    ["16", "Jiří Procházka", "Jiri Prochazka"],
    ["17", "Benoît Saint Denis", "Benoit Saint Denis"],
    ["18", "Jan Błachowicz", "Jan Blachowicz"],
    ["19", "Sean O'Malley", "Sean OMalley"],
  ])("finds %s / %s with ASCII search %s", (suffix, display, query) => {
    const pick = fighter(suffix, display, null);
    const catalog = [...subjects, pick];
    expect(getVisibleUfcFighters(catalog, query)).toEqual([pick]);
    expect(getVisibleUfcFighters(catalog, display)).toEqual([pick]);
    expect(getVisibleUfcFighters(catalog, display.normalize("NFD"))).toEqual([
      pick,
    ]);
  });
  it("finds every catalog fighter by an ASCII spelling", () => {
    const names = ufcCollection.subjects.map(
      (subject) => subject.details.display,
    );
    expect(names.filter(needsTransliteration)).toEqual([]);
  });
  it.each([
    ["Søren Bjørn", "Soren Bjorn"],
    ["ĐORĐE ÐAÐI", "Dorde Dadi"],
    ["Þór Weiß", "Thor Weiss"],
    ["ÆŒ æœ", "aeoe aeoe"],
    ["Işık IŞIK İlhan", "Isik Isik Ilhan"],
    ["Ħamrun Ŧŧ Ŋŋ ĸ", "Hamrun Tt Ngng k"],
    ["Ɓala Ɗanjuma Ƙwari Ƴar", "Bala Danjuma Kwari Yar"],
    ["Ɔfori Ɛdem Ƒafa Ɣ Ʋ", "Ofori Edem Fafa G V"],
    ["Ǿ Ǽ Ǆ ŉ ſ ﬁ", "O Ae Dz n s fi"],
    ["Ｊｏｎｅｓ", "Jones"],
    ["Lone’er Loneʼer Loneʻer Lone'er", "Loneer Loneer Loneer Loneer"],
  ])("folds %s to the same search key as %s", (text, ascii) => {
    expect(needsTransliteration(text)).toBe(false);
    expect(searchKey(text)).toBe(searchKey(ascii));
  });
  it.each([
    ["Чимаев", "Khamzat Chimaev"],
    ["张伟立", "Zhang Weili"],
    ["タイラ", "Tatsuro Taira"],
    ["დვალიშვილი", "Merab Dvalishvili"],
  ])("finds %s as %s once transliteration loads", async (query, display) => {
    const { transliterate } = await loadTransliteration();
    const pick = fighter("21", display, null);
    const catalog = [...subjects, pick];
    expect(needsTransliteration(query)).toBe(true);
    expect(getVisibleUfcFighters(catalog, query, transliterate)).toEqual([
      pick,
    ]);
    expect(getVisibleUfcFighters(catalog, query)).toEqual(
      getVisibleUfcFighters(catalog, ""),
    );
  });
  it("searches all fighters regardless of rank, alphabetically and ignoring case", () => {
    expect(getVisibleUfcFighters(subjects, "  RANKED ")).toEqual([
      second,
      fifteenth,
      eleventh,
      first,
    ]);
    expect(getVisibleUfcFighters(subjects, "allen")).toEqual([unranked]);
    expect(getVisibleUfcFighters(subjects, "ÁLLEN")).toEqual([unranked]);
    expect(getVisibleUfcFighters(subjects, "silva")).toEqual([woman]);
    expect(getVisibleUfcFighters(subjects, "not a fighter")).toEqual([]);
  });
  it("keeps summary labels compact", () => {
    expect(getSubjectAbbreviation(unranked.details)).toBe("B. Allen");
    expect(getSubjectAbbreviation(all.details)).toBe("All Cards");
  });
});
