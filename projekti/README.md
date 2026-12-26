# Nora dhe Ora e Fundit: projekti 3D

Personazhet, dyqani i orëve dhe filmat e shkurtër, në Three.js. Zëri krijohet me numpy.

- `lib.js`: Nora(), Hija(), orët, rekuizitat, drita, teksti `txt()`, kamera `camAt()`, sfondet `P.a/P.b/P.c`
- `films/NN-*.js`: një skedar për film. Duhet të ketë `DUR` dhe `draw(t)`
- `sound/NN.py`: zëri i filmit, shkruan `raw.wav`

## Si krijohet një film (1080×1920, 24 fps)
```
bash build.sh films/02-mos-e-prek.js
python3 render.py s pamje.jpg 0.5,3.6,8.1,17.4 4        # provo disa kuadro para renderimit
python3 render.py 0 246 p1.mp4 & python3 render.py 246 492 p2.mp4 & wait
bash sound.sh sound/02.py
printf "file p1.mp4\nfile p2.mp4\n" > l.txt
ffmpeg -y -f concat -i l.txt -i a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart film.mp4
```
Duhen Node, ffmpeg, Python me playwright, opencv, numpy dhe scipy. Renderimi zgjat rreth 20 minuta me 2 bërthama.

## Episodet (1920×1080)
Filmi fillon me rreshtin `// FORMAT 1920x1080`; `build.sh` ia jep madhësinë `lib.js`-it (`WIDE`). Shorts-et mbeten 1080×1920.
Skenat janë te `S1` si `[kohëzgjatja, (u,q,d)=>...]`. Fillimet e tyre duhet të përputhen me `S` te `sound/03.py`.

## Rregullat e pamjes
- Nora: 10 vjeçe, kaçurrela të zeza, syze të gjelbra, përparëse e verdhë. Hija: mace e errët me sy të verdhë.
- Tekst i shkurtër në shqip, me "ë" dhe "ç", dhe një rresht i vogël në anglisht. Teksti qëndron lart, y 200–560.
- Pothuajse pa fjalë. Problemi shihet në sekondën e parë. Fundi lidhet me fillimin ose lë një mister.
