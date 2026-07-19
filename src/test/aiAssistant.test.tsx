import { describe, it, expect } from "vitest";
import { 
  SUPPORTED_LANGUAGES, 
  getLanguageInfo, 
  matchMultilingualFallback,
  translateStadiumAnnouncement 
} from "../services/aiService";

describe("AI Assistant & Multilingual Service Tests", () => {
  it("should support 8 languages", () => {
    expect(SUPPORTED_LANGUAGES.length).toBe(8);
    const codes = SUPPORTED_LANGUAGES.map(l => l.code);
    expect(codes).toEqual(['en', 'es', 'fr', 'pt', 'de', 'ar', 'hi', 'ja']);
  });

  it("should retrieve language info correctly", () => {
    const spanish = getLanguageInfo('es');
    expect(spanish.name).toBe('Spanish');
    expect(spanish.flag).toBe('🇪🇸');
    expect(spanish.bcp47).toBe('es-ES');

    const defaultLang = getLanguageInfo('unknown');
    expect(defaultLang.code).toBe('en');
  });

  it("should match multilingual fallback for seats in English", () => {
    const response = matchMultilingualFallback("Where is my seat?", "en");
    expect(response).toContain("Section 114");
  });

  it("should match multilingual fallback for seats in Spanish", () => {
    const response = matchMultilingualFallback("¿Dónde está mi asiento?", "es");
    expect(response).toContain("Sección 114");
    expect(response).toContain("Puerta C");
  });

  it("should match multilingual fallback for gates", () => {
    const response = matchMultilingualFallback("Is Gate B busy?", "en");
    expect(response).toContain("Gate C");
  });

  it("should translate announcements into target language", () => {
    const translatedEs = translateStadiumAnnouncement("Gate B is delayed", "es");
    expect(translatedEs).toContain("Puerta B");
    const translatedFr = translateStadiumAnnouncement("Gate B is delayed", "fr");
    expect(translatedFr).toContain("Porte B");
  });
});
