"""Restore the Stage 7 artwork locally, without overwriting conflicting files."""
import hashlib
import io
from pathlib import Path
import re
import zipfile

root = Path(__file__).resolve().parents[1]
parts = root / 'wardrobe-source'
data = b''.join((parts / f'atelier.zip.part-{i:02}').read_bytes() for i in range(10))
if hashlib.sha256(data).hexdigest() != '2588bec4d27d0e89e9eb310154eb11a92f659bcb25a300a223d8322330a11529':
    raise SystemExit('Incomplete or damaged wardrobe archive')
with zipfile.ZipFile(io.BytesIO(data)) as archive:
    names = archive.namelist()
    if len(set(names)) != 2085 or archive.testzip() is not None:
        raise SystemExit('Unexpected wardrobe contents')
    todo = []
    for name in names:
        if not re.fullmatch(r'assets/player-hall/atelier/[0-9]+-[012]-[0-8]\.webp', name):
            raise SystemExit(name)
        target = root / name
        if not target.resolve().is_relative_to(root):
            raise SystemExit(name)
        if target.exists():
            if target.read_bytes() != archive.read(name):
                raise SystemExit(f'Local changes detected: {name}')
        else:
            todo.append(name)
    for name in todo:
        target = root / name
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open('xb') as out:
            out.write(archive.read(name))
    print(f'{len(todo)} restored, {len(names)} verified')
