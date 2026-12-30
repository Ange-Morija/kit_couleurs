#!/usr/bin/env python3
"""Génère palettes.json, palettes.css et assets/js/palettes-data.js depuis data/palettes.json.

    python3 scripts/build.py           # écrit les fichiers
    python3 scripts/build.py --check   # échoue si un fichier est périmé ou un contraste insuffisant
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KEYS = ("fond", "texte", "accent", "bouton", "bouton-texte")
REQUIRED = ("id", "name", "collection", "mood", "description", "colors", "contrast", "source")


def luminance(color):
    channels = (int(color[i:i + 2], 16) / 255 for i in (1, 3, 5))
    r, g, b = (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    high, low = sorted((luminance(a), luminance(b)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def validate(palettes):
    errors, seen = [], set()
    for p in palettes:
        pid = p.get("id", "?")
        missing = [k for k in REQUIRED if not p.get(k)]
        if missing:
            errors.append(f"{pid} : champs manquants {missing}")
            continue
        if pid in seen or not re.fullmatch(r"[a-z0-9-]+", pid):
            errors.append(f"{pid} : identifiant en double ou invalide")
        seen.add(pid)
        colors = p["colors"]
        hexes = [colors.get(k, "") for k in KEYS] + [e["hex"] for e in p.get("extras", [])]
        if not all(re.fullmatch(r"#[0-9A-Fa-f]{6}", h) for h in hexes):
            errors.append(f"{pid} : code hex invalide")
            continue
        pairs = (("texte_sur_fond", "texte", "fond"), ("bouton_texte_sur_bouton", "bouton-texte", "bouton"))
        for name, fg, bg in pairs:
            value = ratio(colors[fg], colors[bg])
            if value < 4.5:
                errors.append(f"{pid} : {fg} sur {bg} = {value:.2f}:1, sous 4,5:1")
            if abs(value - p["contrast"][name]) > 0.011:
                errors.append(f"{pid} : contrast.{name} vaut {p['contrast'][name]}, calculé {value:.2f}")
    return errors


def outputs(data):
    public = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    css = [
        "/* Kit palettes web. Fichier généré par scripts/build.py : modifier data/palettes.json.",
        '   Usage : <body class="palette-aubergine">, puis var(--fond), var(--texte), var(--accent),',
        "   var(--bouton), var(--bouton-texte). Rôles : fond 60 %, texte 30 %, accent et bouton 10 %. */",
    ]
    for p in data["palettes"]:
        css.append(f"\n/* {p['name']} : {p['mood']} */\n.palette-{p['id']} {{")
        css += [f"  --{k}: {p['colors'][k]};" for k in KEYS]
        css.append("}")
    script = "/* Généré par scripts/build.py depuis data/palettes.json. */\nwindow.KIT_DATA = "
    script += json.dumps({"palettes": data["palettes"]}, ensure_ascii=False, separators=(",", ":")) + ";\n"
    return {"palettes.json": public, "palettes.css": "\n".join(css) + "\n", "assets/js/palettes-data.js": script}


def main():
    check = "--check" in sys.argv
    data = json.loads((ROOT / "data/palettes.json").read_text(encoding="utf-8"))
    errors = validate(data["palettes"])
    if not errors:
        for name, content in outputs(data).items():
            path = ROOT / name
            if not check:
                path.write_text(content, encoding="utf-8")
            elif not path.exists() or path.read_text(encoding="utf-8") != content:
                errors.append(f"{name} n'est pas à jour : lancer python3 scripts/build.py")
    for error in errors:
        print("ERREUR", error)
    if not errors:
        print(f"OK : {len(data['palettes'])} palettes, contrastes vérifiés.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
