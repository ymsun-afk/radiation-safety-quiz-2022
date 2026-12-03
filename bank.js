
window.QUIZ_BANK_READY = (async function () {
  const bytes = Uint8Array.from(atob(window.BANK_PARTS.join('')), c => c.charCodeAt(0));
  const unpacked = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  window.QUIZ_BANK = await new Response(unpacked).json();
})();
