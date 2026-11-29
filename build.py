from pathlib import Path
import json
root = Path(__file__).resolve().parent
template = (root / "src/ShieldOS.template.html").read_text(encoding="utf-8")
dj = (root / "src/dj.html").read_text(encoding="utf-8")
encoded = json.dumps(dj, ensure_ascii=False).replace("<", "\\u003c")
(root / "ShieldOS.html").write_text(template.replace("__SHIELD_DJ_JSON__", encoded, 1), encoding="utf-8")
