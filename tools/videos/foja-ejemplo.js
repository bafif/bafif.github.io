// Opens Foja's editor with Inés Ejemplo, the made-up person of Foja's own tests, through «Importar JSON» on the
// welcome screen: the video and the screenshots never show a real CV. Run it as --antes in a fresh profile, after
// an --antes that leaves foja's examples/fictional.project.json in window.inesEjemplo (README, "Videos"); the
// editor's own rules do not let the page download it.
(async () => {
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  if (!window.inesEjemplo) return "falta window.inesEjemplo";
  const json = JSON.stringify(window.inesEjemplo);
  for (let i = 0; i < 100; i++) {
    const campo = document.querySelector('input[type="file"][accept*="json"]');
    if (campo) {
      const datos = new DataTransfer();
      datos.items.add(new File([json], "ines-ejemplo.json", { type: "application/json" }));
      campo.files = datos.files;
      campo.dispatchEvent(new Event("change", { bubbles: true }));
      // Loaded once the profile menu offers her first profile.
      const perfil = Object.values(window.inesEjemplo.profiles)[0].name;
      for (let j = 0; j < 100; j++) {
        await espera(100);
        if ([...document.querySelectorAll("option")].some((o) => o.textContent === perfil)) return "Inés Ejemplo cargada";
      }
      return "importé el archivo pero no aparece Inés";
    }
    await espera(100);
  }
  return "no está el botón de importar";
})()
