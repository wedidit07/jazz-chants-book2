# Jazz Chants · Book 2 (20곡 전체 웹앱)

Jazz Chants Book 2 교재(`JazzChants_Book2_Orange`, 87 slides)의 **전체 20곡(Chant 22 It's Time to Go to Bed ~ Chant 41 Gus Always Takes the Bus)**으로
노래를 듣고, 따라 말하고, 문법 포인트를 익히고, 놀이처럼 활동(객관식·순서·짝잇기·빈칸·분류·찾기·따라쓰기)을 하는 독립 웹앱입니다.
빌드 없이 정적 파일(GitHub Pages)로 동작합니다.

- 라이브: https://wedidit07.github.io/jazz-chants-book2/
- 구성: `index.html`, `css/style.css`, `js/data.js`(20곡 데이터), `js/app.js`
- 음원: `assets/audio/<곡 id>.mp3` (원본 MP3 20곡) + `assets/audio/sent_<곡 id>_<n>.mp3` (Today's Sentences 52개, `edge-tts en-US-JennyNeural`, rate -8%)
- 삽화·아이콘: `assets/img/look-<곡 id>.webp` (750×1000, 홈 카드 썸네일), `chip-<곡 id>-<n>.webp` (원본 PPTX에서 추출·경량화)
- 폰트: `assets/fonts/Pretendard-*.woff2`

## 수록 곡 (20곡 — Book 2 원본 번호 22~41)

| # | 유형 | 제목 | 쪽 | MP3 |
|---|------|------|----|-----|
| 22 | CHANT | It's Time to Go to Bed | p.4–7 | `its-time-to-go-to-bed.mp3` |
| 23 | SONG | I Feel Terrible | p.8–11 | `i-feel-terrible.mp3` |
| 24 | CHANT | I Bought a Dog for My Cat | p.12–15 | `i-bought-a-dog-for-my-cat.mp3` |
| 25 | SONG | The Elbows Song | p.16–19 | `the-elbows-song.mp3` |
| 26 | CHANT | I Love to Say, "I Won't." | p.20–23 | `i-love-to-say-i-wont.mp3` |
| 27 | SONG | I'm Thinking About Tomorrow | p.24–27 | `im-thinking-about-tomorrow.mp3` |
| 28 | CHANT | I Like My Friends | p.28–31 | `i-like-my-friends.mp3` |
| 29 | CHANT | Scaredy Cat | p.32–35 | `scaredy-cat.mp3` |
| 30 | CHANT | Where's Jack? | p.36–39 | `wheres-jack.mp3` |
| 31 | SONG | Who's Knocking at the Door? | p.40–43 | `whos-knocking-at-the-door.mp3` |
| 32 | CHANT | I Saw a Little Beetle in the Kitchen Sink | p.44–47 | `i-saw-a-little-beetle-in-the-kitchen-sink.mp3` |
| 33 | CHANT | When I Was One | p.48–51 | `when-i-was-one.mp3` |
| 34 | SONG | Grandma's Going to the Grocery Store | p.52–55 | `grandmas-going-to-the-grocery-store.mp3` |
| 35 | CHANT | Shoes and Socks | p.56–59 | `shoes-and-socks.mp3` |
| 36 | CHANT | I Asked My Father | p.60–63 | `i-asked-my-father.mp3` |
| 37 | CHANT | What Are You Going to Do When You're Twenty-Two? | p.64–67 | `what-are-you-going-to-do-when-youre-twenty-two.mp3` |
| 38 | CHANT | Polka Dot Pajamas | p.68–71 | `polka-dot-pajamas.mp3` |
| 39 | CHANT | Four Short Poems | p.72–75 | `four-short-poems.mp3` |
| 40 | CHANT | You Did It Again! | p.76–79 | `you-did-it-again.mp3` |
| 41 | CHANT | Gus Always Takes the Bus | p.80–83 | `gus-always-takes-the-bus.mp3` |

- 원본 PPTX 84~86쪽(BOOK 2 REVIEW · MY SONG CHECKLIST · 선생님 페이지)은 교재 부록이라 곡으로 넣지 않았습니다.
- MP3 22~41번은 20곡 모두 PPTX 곡과 1:1로 짝이 맞습니다(보류·누락 곡 없음).

진도(별·퀴즈·활동 상태)는 브라우저 `localStorage`(`jazzChantsBook2.v1`)에 저장됩니다.

- `Let's Sing!` 탭은 플레이어·낱말칩·가사만 있는 1열 집중 레이아웃(`.sing-main`, 최대 1080px 중앙 배치)입니다. 홈 카드 썸네일은 그대로 유지합니다.
- 완료 도장(진도 카드·스탬프·축하 모달·학습 완료 체크리스트)은 없습니다.
- 활동 탭 `Let's Speak & Do It!`은 `A Today's Sentences` → `B Grammar Point` → `C Let's Do It!` 순서이며, 7종 카드형 활동 엔진(choice·order·match·fill·sort·count·trace)을 씁니다.
