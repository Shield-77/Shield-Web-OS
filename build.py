from pathlib import Path
import argparse
import base64
import hashlib
import json
import struct

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description="Build SHIELD OS from its local sources.")
parser.add_argument("--check", action="store_true", help="Verify existing HTML without writing.")
args = parser.parse_args()
src = root / "src"


def sprite(name, width, count):
    data = (src / name).read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n" or data[16:24] != struct.pack(">II", width, width * count):
        raise SystemExit(f"{name} must be a {width} x {width * count} PNG.")
    return base64.b64encode(data).decode("ascii")


template = (src / "ShieldOS.template.html").read_bytes().decode("utf-8")
dj = (src / "dj.html").read_bytes().decode("utf-8")
parts = {
    "__SHIELDUN_FACES__": sprite("shieldun-faces.png", 24, 11),
    "__SHIELDUN_POSES__": sprite("shieldun-poses.png", 36, 3),
    "__SHIELD_DJ_JSON__": json.dumps(dj, ensure_ascii=False).replace("<", "\\u003c"),
}
for marker, content in parts.items():
    if template.count(marker) != 1:
        raise SystemExit(f"Expected exactly one {marker} placeholder.")
    template = template.replace(marker, content, 1)

output = template.encode("utf-8")
target = root / "ShieldOS.html"
if args.check:
    if not target.is_file() or target.read_bytes() != output:
        raise SystemExit("FAIL: ShieldOS.html does not match the sources.")
    print("PASS: ShieldOS.html matches the sources byte for byte.")
else:
    target.write_bytes(output)
print(f"{len(output)} bytes | SHA-256: {hashlib.sha256(output).hexdigest()}")
