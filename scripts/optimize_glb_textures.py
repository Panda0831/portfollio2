#!/usr/bin/env python3
"""Resize embedded PNG textures in a GLB while preserving its geometry and materials."""

import argparse
import json
import struct
from io import BytesIO
from pathlib import Path

from PIL import Image

JSON_CHUNK = 0x4E4F534A
BIN_CHUNK = 0x004E4942


def align4(data: bytearray) -> None:
    data.extend(b"\0" * ((-len(data)) % 4))


def optimize(source: Path, destination: Path, max_dimension: int) -> None:
    data = source.read_bytes()
    magic, version, _ = struct.unpack_from("<4sII", data, 0)
    if magic != b"glTF" or version != 2:
        raise ValueError("Expected a GLB 2.0 file")

    json_length, json_type = struct.unpack_from("<II", data, 12)
    if json_type != JSON_CHUNK:
        raise ValueError("Missing GLB JSON chunk")
    document = json.loads(data[20 : 20 + json_length].decode("utf-8"))

    bin_header = 20 + json_length
    bin_length, bin_type = struct.unpack_from("<II", data, bin_header)
    if bin_type != BIN_CHUNK:
        raise ValueError("Missing GLB binary chunk")
    binary = data[bin_header + 8 : bin_header + 8 + bin_length]

    images_by_view = {image["bufferView"]: image for image in document.get("images", []) if "bufferView" in image}
    rebuilt = bytearray()
    for index, view in enumerate(document.get("bufferViews", [])):
        align4(rebuilt)
        start = view.get("byteOffset", 0)
        payload = binary[start : start + view["byteLength"]]
        image = images_by_view.get(index)
        if image:
            with Image.open(BytesIO(payload)) as texture:
                texture.thumbnail((max_dimension, max_dimension), Image.Resampling.LANCZOS)
                optimized = BytesIO()
                texture.save(optimized, format="PNG", optimize=True)
                payload = optimized.getvalue()
            image["mimeType"] = "image/png"
        view["byteOffset"] = len(rebuilt)
        view["byteLength"] = len(payload)
        rebuilt.extend(payload)

    document["buffers"][0]["byteLength"] = len(rebuilt)
    json_chunk = json.dumps(document, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    json_chunk += b" " * ((-len(json_chunk)) % 4)
    align4(rebuilt)
    binary_chunk = bytes(rebuilt)
    total_length = 12 + 8 + len(json_chunk) + 8 + len(binary_chunk)
    output = bytearray(struct.pack("<4sII", b"glTF", 2, total_length))
    output.extend(struct.pack("<II", len(json_chunk), JSON_CHUNK))
    output.extend(json_chunk)
    output.extend(struct.pack("<II", len(binary_chunk), BIN_CHUNK))
    output.extend(binary_chunk)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(output)
    print(f"{source.stat().st_size:,} -> {destination.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--max-dimension", type=int, default=1024)
    args = parser.parse_args()
    optimize(args.source, args.destination, args.max_dimension)
