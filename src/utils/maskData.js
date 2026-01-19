export function maskSensitiveData(text) {
  // Account numbers
  text = text.replace(/\b\d{9,18}\b/g, m =>
    m.slice(0, -4).replace(/\d/g, "X") + m.slice(-4)
  );

  // IFSC
  text = text.replace(/\b[A-Z]{4}0[A-Z0-9]{6}\b/g, "XXXX0XXXXXX");

  // Mobile
  text = text.replace(/\b\d{10}\b/g, m =>
    m.slice(0, 2) + "XXXXXX" + m.slice(-2)
  );

  // Email
  text = text.replace(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
    "x*****@domain.com"
  );

  // Customer ID
  text = text.replace(
    /\b(Customer\s*ID|CIF)\s*[:\-]?\s*[A-Z0-9]+\b/gi,
    "Customer ID: XXXX"
  );

  // Names
  text = text.replace(/\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)+\b/g, name =>
    name
      .split(" ")
      .map(n => n[0] + "*".repeat(n.length - 1))
      .join(" ")
  );

  return text;
}
