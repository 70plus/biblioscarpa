# Guida rapida al tema biblioscarpa

## Inserire una nuova pagina

Crea un file `.md` nella cartella `content/`. La posizione determina l'URL:

| File | URL |
|---|---|
| `content/contatti.md` | `/contatti/` |
| `content/risorse/qloud.md` | `/risorse/qloud/` |

Struttura minima del file:

    +++
    title = "Titolo della pagina"

    [extra]
    breadcrumb = [
      { name = "Home", url = "/" },
      { name = "Titolo della pagina" },
    ]
    +++

    Testo della pagina in Markdown.

---

## Aggiungere la voce nel menu

Apri `config.toml` e aggiungi la voce in `nav_links`:

    nav_links = [
      { name = "Home", url = "/" },
      { name = "Contatti", url = "/contatti/" },   # ← nuova voce
    ]

Per aggiungerla come sottomenu di una voce esistente:

    { name = "Risorse e strumenti", url = "/risorse/", children = [
      { name = "La base dati (Qloud)", url = "/risorse/qloud/" },
      { name = "Contatti", url = "/contatti/" },   # ← aggiunta qui
    ]},

---
**Immagine con lightbox**

In Markdown basta il pattern standard, nessun shortcode extra:

```markdown
[![Descrizione immagine](static/immagini/foto.png)](/immagini/foto.png)
```

---

**Nota per i box avvisi**

```
{% nota() %}
Ricorda di non condividere la password!
{% end %}

{% nota(type="warning") %}
Attenzione: questa operazione non è reversibile.
{% end %}
```

---

