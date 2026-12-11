export const FORMATE = ["Broșată", "Cartonată", "Digitală"]; // Formatele permise (identice cu ENUM din schema.sql)
const TITLU_MAX = 150; // Lungimea maximă a titlului (identică cu VARCHAR(150) din schema.sql)

export function valideazaCarte(body, { partial = false } = {}) { // Validează datele pentru POST (complet) sau PATCH (parțial)
  const erori = []; // Acumulează mesajele de eroare
  const date = {}; // Acumulează câmpurile curate și validate

  if (!partial || body.titluAutor !== undefined) { // Verifică titluAutor (obligatoriu la POST, opțional la PATCH)
    if (typeof body.titluAutor !== "string" || body.titluAutor.trim() === "") { // Nu poate fi gol
      erori.push("titluAutor este obligatoriu"); // Adaugă eroarea
    } else if (body.titluAutor.trim().length > TITLU_MAX) { // Verifică limita de 150 de caractere
      erori.push(`titluAutor are maximum ${TITLU_MAX} de caractere`); // Adaugă eroarea
    } else { // Dacă este valid
      date.titluAutor = body.titluAutor.trim(); // Salvează valoarea curățată de spații
    } // Închide if-else
  } // Închide verificarea titluAutor

  if (!partial || body.format !== undefined) { // Verifică formatul cărții
    const f = body.format ?? "Broșată"; // Valoare implicită "Broșată"
    if (!FORMATE.includes(f)) { // Verifică să fie în lista permisă
      erori.push(`format trebuie să fie una din: ${FORMATE.join(", ")}`); // Adaugă eroarea
    } else { // Dacă este valid
      date.format = f; // Salvează formatul
    } // Închide if-else
  } // Închide verificarea format

  if (!partial || body.rating !== undefined) { // Verifică evaluarea (1–5)
    const r = body.rating ?? 5; // Valoare implicită 5
    if (!Number.isInteger(r) || r < 1 || r > 5) { // Trebuie să fie întreg între 1 și 5
      erori.push("rating trebuie să fie un număr întreg între 1 și 5"); // Adaugă eroarea
    } else { // Dacă este valid
      date.rating = r; // Salvează nota
    } // Închide if-else
  } // Închide verificarea rating

  if (body.citita !== undefined) { // Verifică statusul citita dacă a fost trimis
    if (typeof body.citita !== "boolean") { // Trebuie să fie strict true sau false
      erori.push("citita trebuie să fie true sau false"); // Adaugă eroarea
    } else { // Dacă este valid
      date.citita = body.citita; // Salvează statusul
    } // Închide if-else
  } else if (!partial) { // La POST, dacă lipsește, pornește cu false
    date.citita = false; // Valoare implicită false
  } // Închide verificarea citita

  if (!partial || body.gen_id !== undefined) { // Verifică cheia străină gen_id (poate fi null sau întreg pozitiv)
    const g = body.gen_id ?? null; // Implicit null (fără gen)
    if (g !== null && (!Number.isInteger(g) || g <= 0)) { // Verifică să fie null sau ID pozitiv
      erori.push("gen_id trebuie să fie un id valid sau null"); // Adaugă eroarea
    } else { // Dacă este valid
      date.gen_id = g; // Salvează gen_id
    } // Închide if-else
  } // Închide verificarea gen_id

  return { erori, date }; // Returnează lista de erori și obiectul curat
} // Închide valideazaCarte

export function parseId(value) { // Transformă un parametru de URL (:id) în întreg pozitiv sau null
  const id = Number(value); // Convertește la număr
  return Number.isInteger(id) && id > 0 ? id : null; // Returnează ID-ul valid sau null
} // Închide parseId