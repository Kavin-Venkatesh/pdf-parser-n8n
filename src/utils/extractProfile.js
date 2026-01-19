export function extractAndMaskProfile(text) {
  const profile = {};

  const nameMatch = text.match(/\bName\s*[:\-]?\s*([A-Z][a-z]+(?:\s[A-Z][a-z]+)+)/i);
  if (nameMatch) {
    profile.name = maskName(nameMatch[1]);
  }

  const accMatch = text.match(/\bAccount\s*(No|Number)?\s*[:\-]?\s*(\d{9,18})/i);
  if (accMatch) {
    profile.accountNumber = maskAccount(accMatch[2]);
  }

  const mobileMatch = text.match(/\b\d{10}\b/);
  if (mobileMatch) {
    profile.mobile = maskMobile(mobileMatch[0]);
  }

  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (emailMatch) {
    profile.email = maskEmail(emailMatch[0]);
  }

  const custIdMatch = text.match(/\b(Customer\s*ID|CIF|Cust\s*ID)\s*[:\-]?\s*([A-Z0-9]+)/i);
  if (custIdMatch) {
    profile.customerId = maskCustomerId(custIdMatch[2]);
  }

  const addressMatch = text.match(
    /\bAddress\s*[:\-]?\s*([\s\S]{20,200}?)(\n|IFSC|Account|Mobile)/i
  );
  if (addressMatch) {
    profile.address = maskAddress(addressMatch[1].trim());
  }

  return profile;
}

function maskName(name) {
  return name.split(" ").map(n => n[0] + "*".repeat(n.length - 1)).join(" ");
}

function maskAccount(acc) {
  return acc.slice(0, -4).replace(/\d/g, "X") + acc.slice(-4);
}

function maskMobile(mobile) {
  return mobile.slice(0, 2) + "XXXXXX" + mobile.slice(-2);
}

function maskEmail(email) {
  const [name, domain] = email.split("@");
  return name[0] + "*".repeat(name.length - 1) + "@" + domain;
}

function maskCustomerId(custId) {
  return "XXXX" + custId.slice(-4);
}

function maskAddress(address) {
  return address.replace(/\b(\w{3,})\b/g, w => w[0] + "*".repeat(w.length - 1));
}