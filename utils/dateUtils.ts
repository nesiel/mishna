export const getHebrewDate = (): string => {
  try {
    // 'he-IL-u-ca-hebrew-nu-hebr' requests the Hebrew calendar with Hebrew numerals
    return new Intl.DateTimeFormat('he-IL-u-ca-hebrew-nu-hebr', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date());
  } catch (e) {
    return "תאריך עברי לא זמין";
  }
};