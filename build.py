from pathlib import Path
import argparse
import hashlib
import json

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description="Build SHIELD OS from its local sources.")
parser.add_argument("--check", action="store_true", help="Verify existing HTML without writing.")
args = parser.parse_args()
template = (root / "src/ShieldOS.template.html").read_bytes().decode("utf-8")
dj = (root / "src/dj.html").read_bytes().decode("utf-8")
marker = "__SHIELD_DJ_JSON__"
if template.count(marker) != 1:
    raise SystemExit("Expected exactly one DJ source placeholder.")
encoded = json.dumps(dj, ensure_ascii=False).replace("<", "\\u003c")
output = template.replace(marker, encoded, 1).encode("utf-8")
target = root / "ShieldOS.html"
if args.check:
    if not target.is_file() or target.read_bytes() != output:
        raise SystemExit("FAIL: ShieldOS.html does not match the sources.")
    print("PASS: ShieldOS.html matches the sources byte for byte.")
else:
    target.write_bytes(output)
print(f"{len(output)} bytes | SHA-256: {hashlib.sha256(output).hexdigest()}")
