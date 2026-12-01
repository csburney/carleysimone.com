#!/bin/bash
# Draft -> live, with the reader layer and the plain-reader check.
set -e
S=/tmp/claude-0/-home-claude/fc2ec4f5-05ad-5631-865a-67c56f002477/scratchpad; R=/home/claude/carleysimone.com; T=$S/tools
cd $R && git pull -q --rebase origin main
python3 $T/build_live.py $S/cx/home-draft.html $R/index.html $S/stage/index.html
cp $R/sitemap.xml $S/stage/; rm -rf $S/stage/media; cp -r $S/cx/media $S/stage/
cd $S && node $T/textdump.js stage/index.html stage_lines.json && python3 $T/readers.py stage/index.html stage_lines.json stage
node $T/readercheck.js stage/index.html
NEW=$(comm -13 <(sort $T/reader_baseline.txt) <(sort reader_stale.txt) | wc -l)
if [ "$NEW" -gt 0 ]; then echo "READER CHECK FAILED: $NEW stale lines"; comm -13 <(sort $T/reader_baseline.txt) <(sort reader_stale.txt); exit 1; fi
cp stage/index.html stage/llms.txt stage/sitemap.xml $R/ && mkdir -p $R/_tools && cp $T/* $R/_tools/
echo "READY"
