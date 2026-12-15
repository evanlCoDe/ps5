#!/bin/sh
set -eu
{
  echo "Hillbomb SF by Aarymanv — https://github.com/Aarymanv/hillbomb-sf"
  echo "Platform changes include frame pacing, session lifecycle and bounded asset loading."
  echo "Map data © OpenStreetMap contributors (ODbL) https://www.openstreetmap.org/copyright"
  echo "See assets/ASSET_LICENSES.md for asset credits."
  for dep in three n8ao postprocessing 3d-tiles-renderer fflate pbf; do
    printf '\n%s\n' "$dep"
    cat node_modules/"$dep"/LICENSE*
  done
} >dist/NOTICES.txt
