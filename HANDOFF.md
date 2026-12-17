# HANDOFF · Video "Một hạt bụi mịn PM2.5 đi vào cơ thể bạn"

Tài liệu bàn giao cho phiên làm việc tiếp theo. Đọc hết trước khi sửa bất cứ thứ gì.

## 1. Mục tiêu

- Làm video hoạt hình giải thích khoa học tiếng Việt, kiểu Kurzgesagt, từ kịch bản *"Kịch bản: Một hạt bụi mịn PM2.5 đi vào cơ thể bạn"*. Kịch bản gốc nằm trong một Claude Doc/artifact của người dùng: `https://claude.ai/code/artifact/87659a7c-52e8-4e6f-9d97-53e639758d41`.
- Dùng skill **kutzergast** (renderer Canvas 2.5D, vẽ bằng code và xuất MP4). Skill gốc ở Google Drive: `https://drive.google.com/drive/folders/1V94kRK-Iv4Er0TCMjAzSgb-aE_aznwLF`. Bản sao đầy đủ nằm trong repo này ở `skill-kutzergast/`.
- Video được chia thành 8 phần, mỗi phần khoảng 1 phút, để dễ sửa từng phần. Sau đó gộp thành video hoàn chỉnh. Bản gộp hiện tại là `pm25-bui-min.mp4` (~7,7 phút).

## 2. Yêu cầu riêng của người dùng (bắt buộc giữ)

1. **Trả lời NGẮN GỌN bằng tiếng Việt** khi báo xong việc. Người dùng không đọc báo cáo dài.
2. **Ngữ pháp và lời đọc tiếng Việt phải tự nhiên.** Người dùng đã bắt lỗi "theo Ngân hàng Thế giới". Đọc kỹ từng câu trước khi tạo giọng.
3. **Phong cách hình:**
   - Flat vector kiểu Kurzgesagt, **không nét viền** (no outlines, borderless).
   - Hình khối hình học bo tròn, tối giản; màu rực, tương phản cao.
   - Gradient mềm, phát sáng nhẹ (subtle glow), có rim light.
   - Nền navy kết hợp màu neon.
   - Video mẫu: Kurzgesagt "Milk. White Poison or Healthy Drink?", `https://youtu.be/oakWgLqCwUc`.
4. **Nhân vật:**
   - Theo kiểu video mẫu: đầu tròn, **mắt chấm**, thân dạng viên thuốc, tay là ống tròn.
   - **Biểu cảm phải đa dạng**, mắt không được bị che (mũ, khẩu trang, ngón tay…).
   - Mỗi người diễn khác nhau: nghiêng đầu, mắt nhìn theo.
5. **Hạt bụi PM2.5 KHÔNG có mặt.** Đại thực bào, chuột, thai nhi thì có mặt.
6. **Nền phải chuyển động** (parallax, drift). Không được có đoạn đứng hình. Mọi xe và nhân vật phải zoom cùng máy quay.
7. **Chuyển cảnh phải được thiết kế:** zoom xuyên, mở tròn (iris), lia nhanh (whip), sọc màu quét. Không cắt cảnh thẳng.
8. **Vẽ bằng code**, không dùng ảnh AI. Người dùng đã chọn như vậy.
9. **Nhạc soạn bằng code**, KHÔNG dùng ElevenLabs. Người dùng đã từ chối vì tốn credit. Nhạc phải "vui tai, hay và hợp", bám theo lời dẫn từng đoạn.
10. **Số liệu phải đối chiếu nguồn chính xác nhất** (xem mục 7).
11. Kịch bản đọc ở tốc độ **1,25x** (Edge, +25%).
12. Đạo cụ mở đầu (khẩu trang vải treo trên xe máy ở cảnh 1) quay lại ở cảnh kết: người lái thứ 2 đeo N95.

## 3. Thông số chính xác

| Mục | Giá trị |
|---|---|
| Khung hình | 1920×1080, 30 fps, H.264 yuv420p |
| Giọng | Edge TTS `vi-VN-NamMinhNeural`, `--rate=+25%` |
| Font | `Inter` (hằng `VN` trong `parts/lib/style.js`), đậm 800–900 |
| Âm lượng | mix.cjs tự cân, bản phần 1 đo được −14,7 LUFS |
| Nhạc | Python/numpy, `parts/lib/musiclib.py` (marimba, glock, pizz, pad, bass, trống, riser, impact…), có reverb khi `finish()` |
| Video gộp | `pm25-bui-min.mp4` (2-pass, 1400 kbps, AAC 160k, ~92 MB, 465,3 s). Bản chất lượng cao 115 MB không đưa lên được vì GitHub giới hạn 100 MB/file. |

**Bảng màu** (`K` trong `parts/lib/style.js`):

```
navy #0a0a3c  deep #13116a  indigo #26238f  blue #3554ff  sky #4f8bff
cyan #38e1ff  mint #3fefc0  lime #b4ff3c  magenta #ff2bd0  pink #ff6fb8
violet #8a3dff  yellow #ffd43b  orange #ff8a3d  red #ff4466  white #ffffff
skin #ffb48a  skinD #e98a6a  hair #2b1a4a  soot #1a1238
PURPLE (props.js) — màu AQI qua aqiColor(v)
```

Phần 6–7 dùng thêm màu tại chỗ:
- hồng phế nang `#ff9ac8`, `#ff7ab8`, `#ff5aa8`, `#ffb0d4`;
- máu `#ff3d5a`, `#d92d4a`, hồng cầu `#ff6a7a`;
- đại thực bào `#c9b8ff`;
- vàng (thí nghiệm Edinburgh) `#ffc83b`.

## 4. Cấu trúc file (trong repo)

```
pm25-bui-min.mp4          video gộp 8 phần (bản nén)
HANDOFF.md                tài liệu này
skill-kutzergast/         bản sao skill (cài vào ~/.claude/skills/kutzergast/)
pm25-test/                project gốc = PHẦN 1
  episode.js              cảnh phần 1 (bản v5 + sửa số liệu), tự chứa helper
  script.txt timing.json compose.py production.json
  main.js render.cjs mix.cjs review.cjs voice.cjs sound.cjs timeline.js films.js
  Studio.html world.js room.js eclipse.js end.js coastlines.js package*.json  (studio của skill)
  v1/ v2/ v5/ v3-episode.js.bak   các bản cũ của phần 1 (chỉ JS, để so sánh)
  parts/
    lib/style.js          helper dùng chung: bảng màu K, title, chip, soot (hạt bụi), mote,
                          person (mood 0–8), scooter, tubeHouse, streetScene, smogBlobs, specks,
                          puff, hệ chuyển cảnh TRANS, drift(), applyTrans()
    lib/props.js          rr() (RNG băm), aqiColor, monitor, truck, mistCannon, site, trash, school,
                          bust() (nhân vật bán thân + khẩu trang), maskOn, pieRing, wedge, fmtN,
                          arrow, aqiPhone, room, windowFrame, purifier, bed
    lib/musiclib.py       nhạc cụ + các đoạn: curious, groove, tense, dark, ambient, soft, ping, hit, roll, finish
    narr/partN.txt|.mp3|.srt   lời đọc đã sửa + giọng Edge + phụ đề mốc thời gian (N=1..8)
    narr/wt.py            in mốc thời gian từng chữ: python3 wt.py 6 7 8
    mkpart.sh N           tạo thư mục p0N (copy studio, symlink node_modules, import giọng)
    sheet.sh              ghép contact sheet: sheet.sh video.mp4 out.png t1 t2 ...
    p02..p08/             mỗi phần: scenes.js, compose.py, production.json, script.txt, timing.json
                          (+ bản copy studio; episode.js là file build ra)
```

Mỗi `episode.js` của phần 3–8 được build như sau:
`cat ../lib/style.js ../lib/props.js scenes.js > episode.js`

**Riêng phần 2:** `cat ../lib/style.js scenes.js > episode.js`, vì scenes.js của p02 tự định nghĩa props.

Nội dung các phần (mốc cảnh xem `shots` trong từng scenes.js):

| Phần | Thời lượng | Nội dung |
|---|---|---|
| 1 | 59 s | Ngã tư Hà Nội, sương bụi, ống xả, PM2.5, lông mũi, cuối năm, AQI 269, gấp 12 lần |
| 2 | 46 s | AQI 349 (12/12/2025), Chỉ thị 19/CT-UBND, nghịch nhiệt "nắp vung" |
| 3 | 66 s | Nguồn bụi (giao thông ≈¼, xe máy, ≈⅔ từ ngoài vào), khẩu trang, app AQI, HEPA |
| 4 | 54 s | Chạy bộ, trong nhà, đóng cửa, người nhạy cảm, hít vào, giải phẫu hạt, "hàng hoá" |
| 5 | 55,3 s | Hơi thở, lít khí, mũi, đường thở, kích thước, thang cuốn chất nhầy, cây phế quản |
| 6 | 64,3 s | Phế nang, hàng trăm triệu, 70 m², thành <1 µm, đại thực bào, stress oxy hoá, ổ viêm |
| 7 | 71,6 s | Vào máu, Edinburgh 2017 (hạt vàng), chuột, khí thải, viêm lan, tim/não, IARC 2013, nhau thai 2019 |
| 8 | 49 s | WHO 70.000 ca, khuyến cáo 2021 10→5 µg, không ngưỡng an toàn, hành trình, AQI, tự bảo vệ, kết |

## 5. Lệnh chạy

```sh
# môi trường (cloud container)
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome   # bắt buộc
cp -r skill-kutzergast ~/.claude/skills/kutzergast                  # cài skill
cd pm25-test && npm ci --ignore-scripts                              # node_modules (puppeteer-core)
# các phần p02..p08 cần symlink: ln -s ../../node_modules parts/p0N/node_modules

# giọng Edge (venv riêng)
python3 -m venv venv && venv/bin/pip install edge-tts numpy scipy
# proxy của container chặn SSL → phải thêm CA proxy vào certifi của venv:
cat /root/.ccr/ca-bundle.crt >> "$(venv/bin/python -c 'import certifi;print(certifi.where())')"
edge-tts --voice vi-VN-NamMinhNeural --rate=+25% --file partN.txt --write-media partN.mp3 --write-subtitles partN.srt
node voice.cjs ../narr/partN.mp3     # import giọng; báo lỗi nếu voice.wav/take.mp3 đã có → chuyển file cũ đi trước

# dựng 1 phần (vd p06)
cd pm25-test/parts/p06
cat ../lib/style.js ../lib/props.js scenes.js > episode.js
node render.cjs check custom                 # thứ tự tham số: mode → film → cờ
node render.cjs proof custom --replace       # bản nháp 960x540 → out/custom-proof.mp4
bash ../sheet.sh out/custom-proof.mp4 sheet.png 3 8 12 ...    # xem contact sheet
python3 compose.py                           # → music.wav (venv có numpy/scipy)
node mix.cjs                                 # cần production.json → production.wav
node render.cjs render custom --replace      # bản cuối → out/custom-render.mp4 (chạy nền, ~5–8 phút)
node review.cjs out/custom-render.mp4        # freezedetect n=-45dB d=0.45 + blackdetect
cp out/custom-render.mp4 ../../pm25-phan6.mp4

# gộp (dùng concat FILTER, KHÔNG dùng concat demuxer — xem mục 8)
ffmpeg -i pm25-phan1.mp4 ... -i pm25-phan8.mp4 -filter_complex "[0:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[v0];[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];...[v0][a0]...concat=n=8:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 25 -tune animation -c:a aac -b:a 160k -movflags +faststart pm25-full-hq.mp4
# rồi nén 2-pass 1450k để < 100 MB cho GitHub
```

Quy tắc của `production.json`:
- `beats` phải trùng với các mốc `shots`;
- phải thỏa `impact < resolve < swell < duration`;
- `effects`: `[loại, t, 0, dài, dB, attack, release]`.

Trong `compose.py`, dòng đầu là:
`import sys; sys.argv[1:]=['<thời lượng>']; exec(open('../lib/musiclib.py').read())`

Lệnh chạy nền:
- Dùng tính năng chạy nền của tool (run_in_background).
- Không dùng chuỗi `&` của shell, vì sẽ bị kill khi shell thoát.

## 6. Đã xong

- Đã cài skill và làm phần 1 qua 5 phiên bản (v1→v5), theo góp ý: màu rực, nhân vật kiểu mẫu, biểu cảm, nền chuyển động, chuyển cảnh, lỗi xe zoom lệch.
- Đã đối chiếu số liệu toàn kịch bản và sửa lời đọc (narr/part*.txt).
- Đã dựng đủ 8 phần, có nhạc riêng từng phần, mix và render 1080p. Phần 1 và 2 đã render lại theo số liệu đã sửa.
- Đã gộp 8 phần thành `pm25-bui-min.mp4` và push lên nhánh `claude/pm25-video` của repo này.
- **Bản 2 (theo góp ý người dùng):**
  - **Câu "Ngân hàng Thế giới" ở phần 3:** sửa từ "…từ bên ngoài: theo Ngân hàng Thế giới, khoảng hai phần ba…" thành "…từ bên ngoài. Một báo cáo của Ngân hàng Thế giới ước tính khoảng hai phần ba…". Chip trên hình đổi thành "báo cáo của Ngân hàng Thế giới".
    - Giọng đọc dài thêm 1,49 s, nên cuối `p03/scenes.js` có đoạn co giãn thời gian `W/Wi`, không phải sửa tay từng mốc.
    - Phần 3 giờ dài 66 s. Các bản cũ giữ lại dưới tên `*_v1.*`.
  - **Nhạc bớt lặp:** viết lại `musiclib.py`. Bản cũ là `musiclib_v1.py`.
    - Mỗi ô nhịp đổi kiểu rải hợp âm (`ARP`).
    - Giai điệu sinh từ `motif()`: nốt hợp âm ở phách mạnh, đi liền bậc, nhịp lấy ngẫu nhiên từ `RHY`.
    - Nhạc cụ giai điệu thay phiên (marimba / pizz / glock).
    - Kick và hi-hat đổi kiểu, có fill trống cuối mỗi câu 4 ô nhịp.
    - Bass nảy hai nốt mỗi ô nhịp.
    - Phần 1 (`pm25-test/compose.py`) chuyển sang dùng musiclib. Phần 2 thêm biến tấu tại chỗ.
    - Video các phần 1, 2, 4–8 chỉ thay âm thanh (ghép lại `production.wav` vào video cũ). Phần 3 render lại toàn bộ.

## 7. Số liệu đã chốt (và nguồn)

- **AQI 269** tối 1/12 là đúng. **176 µg/m³** đo lúc 12h trưa 1/12, nên lời đọc ghi "trong ngày" (Lao Động, IQAir, VTC, RFA).
- **AQI 349** (không phải 348) tại Hai Bà Trưng, ngày 12/12/2025. **Chỉ thị 19/CT-UBND** (10/12/2025) gồm:
  - tăng rửa đường;
  - công trường che chắn, phun nước;
  - lắp cảm biến và camera cho dự án ≥1 ha;
  - dừng đào đường;
  - trường học hạn chế hoạt động ngoài trời, điều chỉnh lịch khi AQI ≥301.

  Nguồn: sggp, vietnamplus, vneconomy.
- **Giao thông ≈ ¼** lượng PM2.5 (Bộ TN-MT ~25%, phân tích nguồn 2026 cho 23%). Đã bỏ chữ "năm 2023".
- **Xe máy** chiếm khoảng 43% phần giao thông trong Vành đai 1 (ADB), lời đọc ghi "gần một nửa".
- **"6,5 triệu xe máy"**: KHÔNG xác minh được, nên đã bỏ. Thay bằng ">450.000 xe máy trong Vành đai 1, ~97% chạy xăng" (baomoi).
- **"40–65% từ ngoài vào"**: thay bằng **"khoảng hai phần ba"** (World Bank 2021).
- **Edinburgh 2017** (Miller et al., ACS Nano, PMC5444047):
  - vàng xuất hiện trong máu sau 15 phút, sau 3 tháng vẫn còn trong máu và nước tiểu, có trong mảng xơ vữa động mạch cổ;
  - đã thêm ý lượng vào máu rất nhỏ;
  - "<10 nm" và "tích tụ ở gan" là kết quả trên chuột, lời đọc ghi rõ.
- **"hàng triệu sợi lông mao"**: đổi thành "vô số".
- **Đã xác nhận đúng:**
  - 70.000 ca tử vong/năm ở VN (WHO, trích State of Global Air 2024);
  - WHO 2021 hạ khuyến cáo từ 10 xuống 5 µg/m³;
  - IARC 2013;
  - muội than ở phía thai nhi của nhau thai (2019);
  - 0,5 L/hơi thở, >10.000 L/ngày, >20 lần chia nhánh, hàng trăm triệu phế nang, ~70 m², thành <1 µm;
  - khẩu trang lọc 94–95%.

## 8. Lỗi còn lại

**Đứng hình** (freezedetect, ngưỡng nên < ~1,5 s):

| Phần | Đoạn đứng hình (giây) |
|---|---|
| 3 | 1,27 (đạt) |
| 4 | 1,43 (đạt) |
| 5 | 1,6 |
| 6 | 1,9 |
| 7 | 1,53 / 1,6 / 1,73 (từ ~41 s, ~51,7 s, ~54,4 s) |
| 8 | **2,2 s ở 6,1 s** (cảnh thước 10→5 µg trước khi hạ) và 1,63 s ở 0 s (cảnh WHO trước khi lưới người hiện) |

→ Cần thêm chuyển động (nền trôi, hạt bay, nhịp nhẹ) ở các đoạn đó.

Lỗi khác:
- **Phần 7, cảnh động mạch cổ:** đầu bệnh nhân bị zoom cắt mất tóc, hình còn thô.
- **Phần 6:** đại thực bào là blob tím; gương mặt dùng `person()` nên có vệt bóng hình bán nguyệt. Chấp nhận được nhưng có thể đẹp hơn.
- **Nhạc:** người dùng chê lặp nhiều nên đã biến tấu lại ở bản 2, nhưng bản mới chưa được người dùng duyệt. Claude không nghe được âm thanh. Nếu vẫn bị chê lặp, cân nhắc thêm hoà âm và chuỗi hợp âm khác nhau cho từng phần (hiện nhiều phần vẫn dùng C–G–Am–F).
- **Video gộp:** đã nén 1450 kbps nên chất lượng thấp hơn từng phần. Bản HQ 115 MB nằm ngoài repo.
- **Phần 1** vẫn là project gốc (episode.js tự chứa helper), không dùng `parts/lib`. Sửa phần 1 thì sửa `pm25-test/episode.js`.

## 9. Đã thử nhưng không được

| Đã thử | Kết quả / cách thay |
|---|---|
| Gộp bằng concat demuxer (`-f concat`) | Hỏng NAL h264, khung lỗi. Dùng **concat filter**. |
| `render.cjs proof --replace` / `--name X` | Bị hiểu nhầm là tên film. Đúng: `proof custom --replace`, dùng đường dẫn out mặc định rồi copy. |
| edge-tts không cấu hình gì | Lỗi SSL qua proxy. Phải thêm CA proxy vào certifi của venv. |
| `rnd(i+N)` với seed liên tiếp | Vị trí ngẫu nhiên tương quan, bụi dồn một cột. Dùng `rr(k)` (băm). |
| `put()` với thời điểm âm trong compose | Lỗi broadcast. `put()` giờ đã tự cắt. |
| `roll()` | Lỗi số phức. Sửa bằng `max(0.0,…)**1.5`. |
| Khẩu trang và ngón tay | Che mắt. Đã dời khẩu trang xuống (n95 r*.27, khác r*.13). |
| Chuỗi `&` trong shell để chạy nền | Bị kill. Dùng run_in_background. |
| Kết nối PC người dùng (máy "Manhdzai", thư mục "Yotube") | Máy không cho phiên cloud dùng. Cần cập nhật app Claude trên máy hoặc kiểm tra Remote Control. |
| Xem video mẫu YouTube | Đã mở host www.youtube.com và i.ytimg.com. Chỉ lấy được thumbnail và storyboard, không tải video. |
| ElevenLabs Music | Người dùng từ chối (tốn credit). Giữ nhạc code. |

## 10. Việc tiếp theo

1. Chờ người dùng xem `pm25-bui-min.mp4` và góp ý từng phần.
2. Sửa các đoạn đứng hình ở mục 8, ưu tiên phần 8 (2,2 s), rồi đến 6, 7, 5.
3. Sửa theo góp ý nhạc và hình. Render lại phần đã sửa, rồi gộp lại theo đúng lệnh ở mục 5.
4. Nếu cần bản chất lượng cao trên GitHub: dùng Git LFS, hoặc tách file < 100 MB, hoặc đưa lên GitHub Release.
5. Merge nhánh `claude/pm25-video` vào `main` khi người dùng đồng ý.

## 11. Đăng YouTube (đã chuẩn bị)

- **Thumbnail:** `pm25-thumbnail.jpg` (1280×720, ~200 KB), mã vẽ ở `pm25-test/parts/thumb/scenes.js`.
  - Nội dung: chữ "BỤI MỊN ĐI ĐÂU?"; nhân vật sốc có giọt mồ hôi và viền sáng cyan; phổi đỏ chứa bụi, có mũi tên vàng chỉ vào; hạt bụi khổng lồ hào quang đỏ lao vào mũi; nhãn đỏ "70.000 ca tử vong/năm ở Việt Nam · WHO".
  - Người dùng muốn thumbnail "gây muốn nhấn vào", nhưng vẫn phải đúng sự thật.
  - Render: `cd parts/thumb && cat ../lib/style.js ../lib/props.js scenes.js > episode.js && node render.cjs frames custom 1.0`, ảnh ra ở `out/custom-00030.jpg`. Thư mục thumb cần copy studio và symlink node_modules như các phần.
- **Tiêu đề đề xuất:** "Bụi mịn đi đâu khi bạn hít vào? Từ mũi đến tận máu". Phương án khác: "Hạt bụi PM2.5 đi vào cơ thể bạn như thế nào? Từ mũi đến tận máu".
- **Mô tả:** tóm tắt hành trình hạt bụi và cách tự bảo vệ. Nguồn: WHO, World Bank 2021, IARC 2013, Miller et al. (ACS Nano 2017), Chỉ thị 19/CT-UBND. Hashtag: #PM25 #bụimịn #HàNội #ônhiễmkhôngkhí #AQI.
- **Google Drive:** connector chỉ tải lên được file khoảng 7 MB, nên video 115 MB không lên được. Người dùng tự tải lên Drive.
