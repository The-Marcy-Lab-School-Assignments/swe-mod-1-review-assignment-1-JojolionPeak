const maskEmail = (email) => {
  const start1 = email.slice(0, email.indexOf('@'));
  const end = email.slice(email.indexOf('@'));
  let start2 = start1.trim()
  if (start2.length <= 2){
    return email;
  };
  return `${start2[0]}***${end}`
}

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)
