async function loadKurdish() {
  const response = await fetch("survey-ckb.json");
  if (!response.ok) throw new Error("Translation unavailable");
  const data = await response.json();
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest("style,script,#languageGate")) continue;
    const key = node.data.trim();
    if (Object.hasOwn(data.ui, key)) node.data = node.data.replace(key, () => data.ui[key]);
  }
  for (const attribute of ["alt", "aria-label", "placeholder"]) {
    document.querySelectorAll("[" + attribute + "]").forEach(element => {
      const key = element.getAttribute(attribute);
      if (Object.hasOwn(data.ui, key)) element.setAttribute(attribute, data.ui[key]);
    });
  }
  document.documentElement.lang = "ckb";
  document.documentElement.dir = "rtl";
  return data;
}
