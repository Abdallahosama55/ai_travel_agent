
export const containsArabic = (text) => {
  if (!text) return false;
  // Arabic Unicode range: \u0600-\u06FF
  const arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text);
};

export const getTextDirection = (text) => {
  return containsArabic(text) ? 'rtl' : 'ltr';
};

export const getDirectionalClasses = (baseClasses, text, rtlClasses = '') => {
  const isRtl = containsArabic(text);
  return isRtl ? `${baseClasses} ${rtlClasses}` : baseClasses;
};
