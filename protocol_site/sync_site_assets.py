from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "protocol"
DEST = ROOT / "protocol_site" / "downloads"

MAP = {
    SOURCE / "SKILL.md": DEST / "Hydrogel-SKILL.md",
    SOURCE / "hydrogel_research_protocol.md": DEST / "Hydrogel-Research-Protocol.md",
    SOURCE / "hydrogel_research_protocol.pdf": DEST / "Hydrogel-Research-Protocol.pdf",
}

DEST.mkdir(parents=True, exist_ok=True)
for s, d in MAP.items():
    if s.exists():
        shutil.copy2(s, d)
        print(f"copied: {s} -> {d}")
    else:
        print(f"missing: {s}")
