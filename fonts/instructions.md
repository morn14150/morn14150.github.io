# launch cmd in /fonts/

python -c "import pathlib; t=''.join(pathlib.Path(p).read_text(encoding='utf-8') for p in ['../indexja.html','../moresocials/indexja.html']); pathlib.Path('ja-chars.txt').write_text(''.join(sorted({c for c in t if ord(c)>127})), encoding='utf-8')"

python -m fontTools.subset YuGothic-ja.woff2 --text-file=ja-chars.txt --flavor=woff2 --output-file=YuGothic-ja-lite.woff2

del ja-chars.txt