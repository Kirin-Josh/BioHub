#!/usr/bin/env bash
# =============================================================================
# BioHub — generate filesystem tree from structure.md
# =============================================================================
#
# RULES (read before editing structure.md or this script)
# -----------------------------------------------------------------------------
# R1. SOURCE OF TRUTH
#     The tree diagram in structure.md is authoritative. This script only
#     materializes directories and empty placeholder files; it does not delete
#     paths removed from the diagram.
#
# R2. ENCODING
#     structure.md MUST be UTF-8 so box-drawing characters (│, ├, └) parse
#     correctly. Use a UTF-8 locale when running this script.
#
# R3. IGNORED LINES
#     Skip: blank lines; lines that are only whitespace; lines that trim to
#     the single gutter character "│" (with optional spaces).
#
# R4. INLINE COMMENTS
#     Strip trailing documentation: from the first ASCII space followed by "#"
#     through end of line (e.g. "…page.tsx  # note" → "…page.tsx"). Do not put
#     unquoted "#" inside path tokens.
#
# R5. ROOT ROW
#     A line that matches ^[[:graph:]]+/\s*$ (after R4) defines the top segment
#     (e.g. "src/"). The stack is reset to that single segment (without the
#     trailing slash).
#
# R6. CHILD ROWS
#     After R4, lines MUST match:
#       ^((│   |    )*)(├──|└──)[[:space:]]+(.+)$
#     The captured prefix is only tree indentation. The last capture is the
#     path segment (file name or directory name with trailing "/").
#
# R7. DEPTH
#     depth = (number of "│   " groups in the prefix) + (number of "    "
#     groups in the prefix) + 1. This matches the visual nesting in structure.md.
#
# R8. STACK
#     Maintain an ordered list of path segments from R5 through the current row.
#     Before applying a row: while stack_depth > depth, pop the last segment.
#     Relative path = join(stack, "/") + "/" + segment (normalize slashes).
#
# R9. DIRECTORY VS FILE
#     If the segment ends with "/", it is a directory: mkdir -p, then push the
#     segment onto the stack without the trailing slash.
#     Otherwise it is a file: mkdir -p parent directory, touch file if missing;
#     do not change the stack.
#
# R10. CLI
#     --root DIR       output root (default: parent of script/)
#     --structure FILE input tree file (default: ../structure.md from script/)
#     --dry-run        print [dir]/[file] paths only; do not write disk
#
# R11. IDEMPOTENCY
#     Directories: mkdir -p. Files: create only if absent (do not overwrite).
#
# =============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
STRUCTURE_PATH="$SCRIPT_DIR/../structure.md"
DRY_RUN=0

usage() {
  echo "Usage: $0 [--dry-run] [--root DIR] [--structure FILE]" >&2
  echo "Rules for structure.md are documented in the header of this script." >&2
  exit 1
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY_RUN=1; shift ;;
    --root)
      [[ $# -ge 2 ]] || usage
      OUT_ROOT="$(cd "$2" && pwd)"
      shift 2
      ;;
    --structure)
      [[ $# -ge 2 ]] || usage
      STRUCTURE_PATH="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
      shift 2
      ;;
    -h|--help) usage ;;
    *) echo "Unknown option: $1" >&2; usage ;;
  esac
done

if [[ ! -f "$STRUCTURE_PATH" ]]; then
  echo "structure file not found: $STRUCTURE_PATH" >&2
  exit 1
fi

strip_trailing_comment() {
  sed 's/[[:space:]]#.*$//;s/[[:space:]]*$//'
}

count_depth_from_prefix() {
  local prefix="$1"
  local c1=0 c2=0 x="$prefix"
  while [[ "$x" == '│   '* ]]; do
    x="${x#'│   '}"
    ((++c1)) || true
  done
  while [[ "$x" == '    '* ]]; do
    x="${x#'    '}"
    ((++c2)) || true
  done
  echo $((c1 + c2 + 1))
}

# stack: global via nameref or parallel arrays — use declare -a STACK
declare -a STACK=()

stack_depth() { echo "${#STACK[@]}"; }

stack_pop_while_gt() {
  local depth="$1"
  while (( $(stack_depth) > depth )); do
    (( $(stack_depth) > 0 )) || break
    STACK=("${STACK[@]:0:$(($(stack_depth) - 1))}")
  done
}

stack_push() { STACK+=("$1"); }

join_stack_slash() {
  local out="" s
  for s in "${STACK[@]}"; do
    [[ -z "$out" ]] && out="$s" || out="$out/$s"
  done
  printf '%s' "$out"
}

dir_count=0
file_count=0

echo "Reading: $STRUCTURE_PATH"
echo "Output root: $OUT_ROOT"

while IFS= read -r line || [[ -n "${line:-}" ]]; do
  raw="$(printf '%s' "$line" | strip_trailing_comment | tr -d '\r')"
  [[ -z "${raw//[[:space:]]/}" ]] && continue
  [[ "$raw" =~ ^[[:space:]]*│[[:space:]]*$ ]] && continue

  # R5 root
  if [[ "$raw" =~ ^([[:graph:]]+)/[[:space:]]*$ ]]; then
    STACK=("${BASH_REMATCH[1]}")
    continue
  fi

  # R6 branch row (BASH_REMATCH[1] = full indent prefix; [4] = path segment)
  if [[ ! "$raw" =~ ^((│   |    )*)(├──|└──)[[:space:]]+(.+)$ ]]; then
    continue
  fi

  prefix="${BASH_REMATCH[1]}"
  segment="${BASH_REMATCH[4]}"
  segment="${segment%"${segment##*[![:space:]]}"}" # rtrim only

  [[ -z "$segment" ]] && continue

  depth="$(count_depth_from_prefix "$prefix")"
  stack_pop_while_gt "$depth"

  if [[ "$segment" == */ ]]; then
    name="${segment%/}"
    rel="$(join_stack_slash)/$name"
    ((++dir_count)) || true
    if [[ "$DRY_RUN" -eq 1 ]]; then
      printf '[dir]  %s\n' "$rel"
    else
      mkdir -p "$OUT_ROOT/$rel"
    fi
    stack_push "$name"
  else
    rel="$(join_stack_slash)/$segment"
    ((++file_count)) || true
    if [[ "$DRY_RUN" -eq 1 ]]; then
      printf '[file] %s\n' "$rel"
    else
      mkdir -p "$OUT_ROOT/$(dirname "$rel")"
      [[ -f "$OUT_ROOT/$rel" ]] || : >"$OUT_ROOT/$rel"
    fi
  fi
done <"$STRUCTURE_PATH"

echo "Directories: $dir_count, files: $file_count"
if [[ "$DRY_RUN" -eq 1 ]]; then
  echo ""
  echo "Dry run: no files written."
else
  echo ""
  echo "Done."
fi
