/* Jazz Chants Book 2 · 20곡 전체 데이터
   모든 가사·문장·문법·그림은 원본 PPTX(JazzChants_Book2_Orange, 87 slides)에서 그대로 추출했습니다.
   Chant 22 It's Time to Go to Bed(p.4~7) ~ Chant 41 Gus Always Takes the Bus(p.80~83). */
window.JAZZ_DATA = {
  "siteTitle": "Jazz Chants · Book 2",
  "subtitle": "Book 2 · 20곡 · Let's Sing & Learn!",
  "songs": [
    {
      "id": "its-time-to-go-to-bed",
      "kind": "CHANT",
      "badge": "CHANT 22",
      "title": "It's Time to Go to Bed",
      "topic": "하루 일과 · It's time to ~ / have to · must",
      "page": "Book 2 · p.4–7",
      "accent": "#E86428",
      "audio": "assets/audio/its-time-to-go-to-bed.mp3",
      "look": "assets/img/look-its-time-to-go-to-bed.webp",
      "lookAlt": "It's Time to Go to Bed 활동지: 시계 그림과 '1. It's time to have lunch' 등 하루 일과 문장 6개",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-its-time-to-go-to-bed-1.webp"
          ],
          "label": "Time to go to bed!"
        },
        {
          "imgs": [
            "assets/img/chip-its-time-to-go-to-bed-2.webp"
          ],
          "label": "Time to get up!"
        },
        {
          "imgs": [
            "assets/img/chip-its-time-to-go-to-bed-3.webp"
          ],
          "label": "What time is it?"
        }
      ],
      "lyrics": [
        {
          "text": "It's time to go to bed."
        },
        {
          "text": "What time is it?",
          "echo": true
        },
        {
          "text": "It's time to go to bed."
        },
        {
          "text": "What time is it?",
          "echo": true
        },
        {
          "text": "It's time to go to bed."
        },
        {
          "text": "I don't want to go to bed.",
          "echo": true
        },
        {
          "text": "You have to go to bed."
        },
        {
          "text": "What time is it?",
          "echo": true
        },
        {
          "text": "You've got to go to bed."
        },
        {
          "text": "I don't want to go to bed.",
          "echo": true
        },
        {
          "text": "You must go to bed."
        },
        {
          "text": "I don't want to go to bed.",
          "echo": true
        },
        {
          "text": "I'm not sleepy,",
          "echo": true
        },
        {
          "text": "I'm not sleepy.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "It's time to get up."
        },
        {
          "text": "What time is it?",
          "echo": true
        },
        {
          "text": "It's time to get up."
        },
        {
          "text": "What time is it?",
          "echo": true
        },
        {
          "text": "It's time to get up."
        },
        {
          "text": "I don't want to get up.",
          "echo": true
        },
        {
          "text": "You have to get up."
        },
        {
          "text": "I don't want to get up.",
          "echo": true
        },
        {
          "text": "You've got to get up."
        },
        {
          "text": "I don't want to get up.",
          "echo": true
        },
        {
          "text": "You must get up."
        },
        {
          "text": "I don't want to get up.",
          "echo": true
        },
        {
          "text": "I don't want to get up.",
          "echo": true
        },
        {
          "text": "I'm sleepy,",
          "echo": true
        },
        {
          "text": "I'm sleepy.",
          "echo": true
        }
      ],
      "sentences": [
        "It's time to go to bed.",
        "I don't want to go to bed.",
        "What time is it?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_its_time_to_go_to_bed_1.mp3",
        "assets/audio/sent_its_time_to_go_to_bed_2.mp3",
        "assets/audio/sent_its_time_to_go_to_bed_3.mp3"
      ],
      "grammar": {
        "title": "It's time to ~ / have to · must",
        "lines": [
          "It's time to ~ = ~할 시간이야",
          "have to / have got to / must = ~해야 해요",
          "don't want to → don't wanna"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "fill",
            "id": "daily-fill",
            "title": "Read & Write · 하루의 일과 완성",
            "hint": "보기에서 골라 하루의 일과를 완성해요.",
            "bank": [
              "get up",
              "have breakfast",
              "go to school",
              "go to bed"
            ],
            "items": [
              {
                "before": "7:00 a.m.  It's time to ",
                "after": ".",
                "answer": "get up"
              },
              {
                "before": "7:30 a.m.  It's time to ",
                "after": ".",
                "answer": "have breakfast"
              },
              {
                "before": "8:00 a.m.  It's time to ",
                "after": ".",
                "answer": "go to school"
              },
              {
                "before": "9:00 p.m.  It's time to ",
                "after": ".",
                "answer": "go to bed"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "time-quiz",
            "title": "It's time to? have to? must?",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "'~할 시간이야' 를 영어로?",
                "opts": [
                  "It's time to ~.",
                  "You have to ~."
                ],
                "answer": "It's time to ~."
              },
              {
                "q": "have to / have got to / must = ?",
                "opts": [
                  "~해야 해요",
                  "~하고 싶어요"
                ],
                "answer": "~해야 해요"
              },
              {
                "q": "don't want to → don't ___",
                "opts": [
                  "wanna",
                  "gonna"
                ],
                "answer": "wanna"
              },
              {
                "q": "I ___ want to go to bed. (가기 싫어)",
                "opts": [
                  "don't",
                  "doesn't"
                ],
                "answer": "don't"
              },
              {
                "q": "It's time to get up. → 언제 하는 일이에요?",
                "opts": [
                  "아침에 일어날 때",
                  "밤에 잘 때"
                ],
                "answer": "아침에 일어날 때"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "It's time to go to bed.",
              "What time is it?",
              "I don't want to go to bed.",
              "You have to go to bed."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 내 하루 일과도 그려 보세요.",
            "words": [
              "It's time to go to bed.",
              "I don't want to go to bed.",
              "What time is it?"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "i-feel-terrible",
      "kind": "SONG",
      "badge": "SONG 23",
      "title": "I Feel Terrible",
      "topic": "아픈 곳 말하기 · I've got a ~",
      "page": "Book 2 · p.8–11",
      "accent": "#D97706",
      "audio": "assets/audio/i-feel-terrible.mp3",
      "look": "assets/img/look-i-feel-terrible.webp",
      "lookAlt": "I Feel Terrible 활동지: DOCTOR·BACK·HAND·HEAD 등 알파벳 퍼즐과 아픈 아이 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-i-feel-terrible-1.webp"
          ],
          "label": "a fever"
        },
        {
          "imgs": [
            "assets/img/chip-i-feel-terrible-2.webp"
          ],
          "label": "a blister"
        },
        {
          "imgs": [
            "assets/img/chip-i-feel-terrible-3.webp"
          ],
          "label": "a toothache"
        },
        {
          "imgs": [
            "assets/img/chip-i-feel-terrible-4.webp"
          ],
          "label": "I feel terrible."
        }
      ],
      "lyrics": [
        {
          "text": "I've got a headache."
        },
        {
          "text": "I've got a headache,"
        },
        {
          "text": "I don't want to go to bed.",
          "gapAfter": true
        },
        {
          "text": "I've got a fever."
        },
        {
          "text": "I've got a fever."
        },
        {
          "text": "I don't want to do my homework.",
          "gapAfter": true
        },
        {
          "text": "I've got a stomachache."
        },
        {
          "text": "I've got a stomachache."
        },
        {
          "text": "I don't want to eat my lunch,",
          "gapAfter": true
        },
        {
          "text": "I've got a blister."
        },
        {
          "text": "I've got a blister."
        },
        {
          "text": "I don't want to see my sister,",
          "gapAfter": true
        },
        {
          "text": "Every time I get a headache,"
        },
        {
          "text": "Mama takes me to the doctor.",
          "gapAfter": true
        },
        {
          "text": "Every time I get a fever,"
        },
        {
          "text": "Mama takes me to the nurse.",
          "gapAfter": true
        },
        {
          "text": "Every time I get a toothache,"
        },
        {
          "text": "Mama takes me to the dentist.",
          "gapAfter": true
        },
        {
          "text": "Every time I see the dentist,"
        },
        {
          "text": "I always come home feeling worse.",
          "gapAfter": true
        },
        {
          "text": "I've got a headache,"
        },
        {
          "text": "I've got a headache."
        },
        {
          "text": "I don't want to go to bed.",
          "gapAfter": true
        },
        {
          "text": "I've got a fever."
        },
        {
          "text": "I've got a fever."
        },
        {
          "text": "I don't want to do my homework,",
          "gapAfter": true
        },
        {
          "text": "I've got a stomachache,"
        },
        {
          "text": "I've got a stomachache."
        },
        {
          "text": "I don't want to eat my lunch,",
          "gapAfter": true
        },
        {
          "text": "I've got a blister."
        },
        {
          "text": "I've got a blister."
        },
        {
          "text": "I don't want to see my sister,"
        }
      ],
      "sentences": [
        "I've got a headache.",
        "I've got a fever."
      ],
      "sentenceAudio": [
        "assets/audio/sent_i_feel_terrible_1.mp3",
        "assets/audio/sent_i_feel_terrible_2.mp3"
      ],
      "grammar": {
        "title": "I've got a ~ (아파요)",
        "lines": [
          "I've got a ~ = 나 ~가 있어(아파)",
          "headache 두통 · fever 열",
          "stomachache 배앓이 · blister 물집"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "sickness-match",
            "title": "Read & Match · 아픈 곳 이어요",
            "hint": "아픈 곳을 나타내는 표현과 뜻을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "a headache",
                "right": "두통"
              },
              {
                "left": "a fever",
                "right": "열"
              },
              {
                "left": "a stomachache",
                "right": "배앓이"
              },
              {
                "left": "a blister",
                "right": "물집"
              },
              {
                "left": "a toothache",
                "right": "치통"
              },
              {
                "left": "a cold",
                "right": "감기"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "feel-quiz",
            "title": "I've got a ___ .",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "I've got a ___ . (머리가 아파요)",
                "opts": [
                  "headache",
                  "fever",
                  "toothache"
                ],
                "answer": "headache"
              },
              {
                "q": "I've got a ___ . (이가 아파요)",
                "opts": [
                  "toothache",
                  "headache",
                  "cold"
                ],
                "answer": "toothache"
              },
              {
                "q": "I've got a ___ . (열이 나요)",
                "opts": [
                  "fever",
                  "blister",
                  "stomachache"
                ],
                "answer": "fever"
              },
              {
                "q": "I've got a ___ . (배가 아파요)",
                "opts": [
                  "stomachache",
                  "toothache",
                  "fever"
                ],
                "answer": "stomachache"
              },
              {
                "q": "'나 ~가 있어(아파)' 를 영어로?",
                "opts": [
                  "I've got a ~",
                  "I've got to ~"
                ],
                "answer": "I've got a ~"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 아픈 곳을 그려 보세요.",
            "words": [
              "I've got a headache.",
              "I've got a fever.",
              "I feel terrible."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "i-bought-a-dog-for-my-cat",
      "kind": "CHANT",
      "badge": "CHANT 24",
      "title": "I Bought a Dog for My Cat",
      "topic": "과거와 안 좋아함 · bought / didn't like",
      "page": "Book 2 · p.12–15",
      "accent": "#147A63",
      "audio": "assets/audio/i-bought-a-dog-for-my-cat.mp3",
      "look": "assets/img/look-i-bought-a-dog-for-my-cat.webp",
      "lookAlt": "I Bought a Dog for My Cat 활동지: 강아지·새·집·새장 그림과 문장 빈칸 문제",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-i-bought-a-dog-for-my-cat-1.webp",
            "assets/img/chip-i-bought-a-dog-for-my-cat-2.webp"
          ],
          "label": "a dog for my cat"
        },
        {
          "imgs": [
            "assets/img/chip-i-bought-a-dog-for-my-cat-3.webp"
          ],
          "label": "a bird for my cat"
        },
        {
          "imgs": [
            "assets/img/chip-i-bought-a-dog-for-my-cat-4.webp"
          ],
          "label": "a house for the dog"
        }
      ],
      "lyrics": [
        {
          "text": "I bought a dog for my cat."
        },
        {
          "text": "The cat didn't like the dog. Meow!",
          "echo": true
        },
        {
          "text": "I bought a bird for my cat."
        },
        {
          "text": "The cat didn't like the bird. Meow!",
          "echo": true
        },
        {
          "text": "I bought a house for the dog."
        },
        {
          "text": "The dog didn't like the house. Grrr!",
          "echo": true
        },
        {
          "text": "I bought a cage for the bird."
        },
        {
          "text": "The bird didn't like the cage. Peep!",
          "echo": true
        },
        {
          "text": "The cat didn't like the dog, Meow!"
        },
        {
          "text": "The dog didn't like the cat. Grrr!"
        },
        {
          "text": "Nobody liked the bird. Peep!"
        },
        {
          "text": "Nobody liked the bird. Peep!",
          "echo": true
        }
      ],
      "sentences": [
        "I bought a dog for my cat.",
        "The cat didn't like the dog."
      ],
      "sentenceAudio": [
        "assets/audio/sent_i_bought_a_dog_for_my_cat_1.mp3",
        "assets/audio/sent_i_bought_a_dog_for_my_cat_2.mp3"
      ],
      "grammar": {
        "title": "buy → bought · didn't like",
        "lines": [
          "buy(사다) → bought(샀다)",
          "like(좋아하다) → didn't like(좋아하지 않았다)",
          "앞 문장의 dog가 다음 문장에서 주인공이 돼요."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "fill",
            "id": "story-fill",
            "title": "Read & Write · 과거의 일 완성",
            "hint": "보기에서 골라 과거의 일을 완성해요.",
            "bank": [
              "bought",
              "didn't",
              "dog",
              "house"
            ],
            "items": [
              {
                "before": "I ",
                "after": " a toy for my cat.",
                "answer": "bought"
              },
              {
                "before": "The cat ",
                "after": " like the toy.",
                "answer": "didn't"
              },
              {
                "before": "I bought a bone for my ",
                "after": ".",
                "answer": "dog"
              },
              {
                "before": "I bought a ",
                "after": " for the dog.",
                "answer": "house"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "bought-quiz",
            "title": "bought / didn't like",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "buy(사다) → ? (샀다)",
                "opts": [
                  "bought",
                  "buyed",
                  "buys"
                ],
                "answer": "bought"
              },
              {
                "q": "like(좋아하다) → ? (좋아하지 않았다)",
                "opts": [
                  "didn't like",
                  "don't like",
                  "doesn't like"
                ],
                "answer": "didn't like"
              },
              {
                "q": "The cat didn't like the dog. = ?",
                "opts": [
                  "고양이는 개를 좋아하지 않았어요.",
                  "고양이는 개를 좋아했어요."
                ],
                "answer": "고양이는 개를 좋아하지 않았어요."
              },
              {
                "q": "Nobody liked the bird. = ?",
                "opts": [
                  "아무도 그 새를 좋아하지 않았어요.",
                  "모두가 그 새를 좋아했어요."
                ],
                "answer": "아무도 그 새를 좋아하지 않았어요."
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "I bought a dog for my cat.",
              "The cat didn't like the dog. Meow!",
              "I bought a bird for my cat.",
              "The cat didn't like the bird. Meow!"
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 내가 사 주고 싶은 것도 그려 보세요.",
            "words": [
              "I bought a dog for my cat.",
              "The cat didn't like the dog.",
              "Nobody liked the bird."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "the-elbows-song",
      "kind": "SONG",
      "badge": "SONG 25",
      "title": "The Elbows Song",
      "topic": "바른 자세 · take ~ off / keep ~ on",
      "page": "Book 2 · p.16–19",
      "accent": "#2563EB",
      "audio": "assets/audio/the-elbows-song.mp3",
      "look": "assets/img/look-the-elbows-song.webp",
      "lookAlt": "The Elbows Song 활동지: 식탁에 둘러앉아 식사하는 가족 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-the-elbows-song-1.webp"
          ],
          "label": "at the table"
        },
        {
          "imgs": [
            "assets/img/chip-the-elbows-song-2.webp"
          ],
          "label": "elbows off"
        },
        {
          "imgs": [
            "assets/img/chip-the-elbows-song-3.webp"
          ],
          "label": "feet on the floor"
        },
        {
          "imgs": [
            "assets/img/chip-the-elbows-song-4.webp"
          ],
          "label": "hat off"
        }
      ],
      "lyrics": [
        {
          "text": "Take your elbows"
        },
        {
          "text": "off the table."
        },
        {
          "text": "Keep those big feet"
        },
        {
          "text": "on the floor.",
          "gapAfter": true
        },
        {
          "text": "Take your hat off"
        },
        {
          "text": "when you come in."
        },
        {
          "text": "You're not outside,"
        },
        {
          "text": "anymore.",
          "gapAfter": true
        },
        {
          "text": "Keep your mouth shut"
        },
        {
          "text": "when you're eating."
        },
        {
          "text": "If you're hungry,"
        },
        {
          "text": "ask for more.",
          "gapAfter": true
        },
        {
          "text": "But take your elbows"
        },
        {
          "text": "off the table,"
        },
        {
          "text": "and keep those big feet"
        },
        {
          "text": "on the floor."
        }
      ],
      "sentences": [
        "Take your elbows off the table.",
        "Keep those big feet on the floor."
      ],
      "sentenceAudio": [
        "assets/audio/sent_the_elbows_song_1.mp3",
        "assets/audio/sent_the_elbows_song_2.mp3"
      ],
      "grammar": {
        "title": "take ~ off / keep ~ on",
        "lines": [
          "take ~ off = ~을 떼어 내요",
          "keep ~ on = ~을 계속 올려 둬요",
          "off ↔ on (반대말)"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "sort",
            "id": "off-on-sort",
            "title": "Read & Write · off 또는 on",
            "hint": "빈칸에 off 가 맞는지 on 이 맞는지 알맞은 칸을 눌러 보세요.",
            "columns": [
              "off",
              "on"
            ],
            "items": [
              {
                "label": "Take your elbows ___ the table.",
                "answer": "off"
              },
              {
                "label": "Keep your feet ___ the floor.",
                "answer": "on"
              },
              {
                "label": "Take your hat ___ .",
                "answer": "off"
              },
              {
                "label": "Turn the lights ___ .  (켜요)",
                "answer": "on"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "elbows-quiz",
            "title": "off? on?",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "take ~ off = ?",
                "opts": [
                  "~을 떼어 내요",
                  "~을 계속 올려 둬요"
                ],
                "answer": "~을 떼어 내요"
              },
              {
                "q": "keep ~ on = ?",
                "opts": [
                  "~을 계속 올려 둬요",
                  "~을 떼어 내요"
                ],
                "answer": "~을 계속 올려 둬요"
              },
              {
                "q": "off 의 반대말은?",
                "opts": [
                  "on",
                  "in",
                  "up"
                ],
                "answer": "on"
              },
              {
                "q": "Take your hat ___ . (모자를 벗어)",
                "opts": [
                  "off",
                  "on"
                ],
                "answer": "off"
              },
              {
                "q": "Keep your feet ___ the floor.",
                "opts": [
                  "on",
                  "off"
                ],
                "answer": "on"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 바른 식사 자세도 그려 보세요.",
            "words": [
              "Take your elbows off the table.",
              "Keep those big feet on the floor.",
              "Take your hat off when you come in."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "i-love-to-say-i-wont",
      "kind": "CHANT",
      "badge": "CHANT 26",
      "title": "I Love to Say, \"I Won't.\"",
      "topic": "줄임말 · can't / won't / don't",
      "page": "Book 2 · p.20–23",
      "accent": "#DC2626",
      "audio": "assets/audio/i-love-to-say-i-wont.mp3",
      "look": "assets/img/look-i-love-to-say-i-wont.webp",
      "lookAlt": "I Love to Say, \"I Won't.\" 활동지: 'I can't.' 'I won't.' 'I can.' 'I can!' 그림 카드와 8컷 만화",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-i-love-to-say-i-wont-1.webp"
          ],
          "label": "I won't!"
        },
        {
          "imgs": [
            "assets/img/chip-i-love-to-say-i-wont-2.webp"
          ],
          "label": "I can't."
        },
        {
          "imgs": [
            "assets/img/chip-i-love-to-say-i-wont-3.webp"
          ],
          "label": "Yes, you can!"
        }
      ],
      "lyrics": [
        {
          "text": "I love to say, “I can't.”"
        },
        {
          "text": "I love to say, “I won't.”",
          "echo": true
        },
        {
          "text": "I love to say, “I'm not.”"
        },
        {
          "text": "I love to say, “I don't.”",
          "echo": true
        },
        {
          "text": "I love to say, “I will.”"
        },
        {
          "text": "I love to say, “I am.”",
          "echo": true
        },
        {
          "text": "I love to say, “I do.”"
        },
        {
          "text": "I love to say, “I can.”",
          "echo": true
        },
        {
          "text": "I love to say, “I won't.”"
        },
        {
          "text": "I don't.",
          "echo": true
        },
        {
          "text": "I love to say, “I won't.”"
        },
        {
          "text": "I don't.",
          "echo": true
        },
        {
          "text": "Say, “I won't.”"
        },
        {
          "text": "I won't, I won't.",
          "echo": true
        },
        {
          "text": "I won't say, “I won't.”",
          "echo": true
        },
        {
          "text": "I won't.",
          "echo": true
        },
        {
          "text": "Say, “I can't.”"
        },
        {
          "text": "I can't, I can't.",
          "echo": true
        },
        {
          "text": "I can't say, “I can't.”",
          "echo": true
        },
        {
          "text": "I can't.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "Yes, you can."
        },
        {
          "text": "No, I can't.",
          "echo": true
        },
        {
          "text": "Yes, you can."
        },
        {
          "text": "No, I can't.",
          "echo": true
        },
        {
          "text": "You can do it."
        },
        {
          "text": "No, I can't.",
          "echo": true
        },
        {
          "text": "Yes, you can."
        },
        {
          "text": "No, I can't.",
          "echo": true
        },
        {
          "text": "Yes, you can."
        },
        {
          "text": "Yes, you can."
        }
      ],
      "sentences": [
        "I love to say, \"I won't.\"",
        "I can't.",
        "I don't."
      ],
      "sentenceAudio": [
        "assets/audio/sent_i_love_to_say_i_wont_1.mp3",
        "assets/audio/sent_i_love_to_say_i_wont_2.mp3",
        "assets/audio/sent_i_love_to_say_i_wont_3.mp3"
      ],
      "grammar": {
        "title": "줄임말 · can't / won't / don't",
        "lines": [
          "줄임말 짝 찾기",
          "can't = cannot",
          "won't = will not",
          "don't = do not",
          "I'm = I am"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "contraction-match",
            "title": "Read & Match · 줄임말 짝",
            "hint": "줄임말과 원래 표현을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "can't",
                "right": "cannot"
              },
              {
                "left": "won't",
                "right": "will not"
              },
              {
                "left": "don't",
                "right": "do not"
              },
              {
                "left": "I'm",
                "right": "I am"
              },
              {
                "left": "isn't",
                "right": "is not"
              },
              {
                "left": "aren't",
                "right": "are not"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "wont-quiz",
            "title": "can't · won't · don't",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "can't = ?",
                "opts": [
                  "cannot",
                  "will not",
                  "do not"
                ],
                "answer": "cannot"
              },
              {
                "q": "won't = ?",
                "opts": [
                  "will not",
                  "cannot",
                  "do not"
                ],
                "answer": "will not"
              },
              {
                "q": "don't = ?",
                "opts": [
                  "do not",
                  "is not",
                  "am not"
                ],
                "answer": "do not"
              },
              {
                "q": "isn't = ?",
                "opts": [
                  "is not",
                  "are not",
                  "do not"
                ],
                "answer": "is not"
              },
              {
                "q": "I'm = ?",
                "opts": [
                  "I am",
                  "I will",
                  "I do"
                ],
                "answer": "I am"
              },
              {
                "q": "Yes, you ___ . (할 수 있어!)",
                "opts": [
                  "can",
                  "can't"
                ],
                "answer": "can"
              }
            ]
          },
          {
            "kind": "count",
            "id": "wont-count",
            "title": "won't 찾기!",
            "hint": "가사에서 won't 를 모두 찾아 눌러 보세요.",
            "target": "won't",
            "lines": [
              "I love to say, “I can't.”",
              "I love to say, “I won't.”",
              "I love to say, “I'm not.”",
              "I love to say, “I don't.”",
              "I love to say, “I will.”",
              "I love to say, “I am.”",
              "I love to say, “I do.”",
              "I love to say, “I can.”",
              "I love to say, “I won't.”",
              "I don't.",
              "I love to say, “I won't.”",
              "I don't.",
              "Say, “I won't.”",
              "I won't, I won't.",
              "I won't say, “I won't.”",
              "I won't.",
              "Say, “I can't.”",
              "I can't, I can't.",
              "I can't say, “I can't.”",
              "I can't.",
              "Yes, you can.",
              "No, I can't.",
              "Yes, you can.",
              "No, I can't.",
              "You can do it.",
              "No, I can't.",
              "Yes, you can.",
              "No, I can't.",
              "Yes, you can.",
              "Yes, you can."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 내가 할 수 있는 일도 그려 보세요.",
            "words": [
              "I love to say, \"I won't.\"",
              "I can't.",
              "I don't."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "im-thinking-about-tomorrow",
      "kind": "SONG",
      "badge": "SONG 27",
      "title": "I'm Thinking About Tomorrow",
      "topic": "질문하는 말 · What / Where / When / How long / How much",
      "page": "Book 2 · p.24–27",
      "accent": "#7C3AED",
      "audio": "assets/audio/im-thinking-about-tomorrow.mp3",
      "look": "assets/img/look-im-thinking-about-tomorrow.webp",
      "lookAlt": "I'm Thinking About Tomorrow 활동지: START HERE 표시가 있는 마을 지도와 'What are five things you saw on your trip?' 질문",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-im-thinking-about-tomorrow-1.webp"
          ],
          "label": "tomorrow"
        },
        {
          "imgs": [
            "assets/img/chip-im-thinking-about-tomorrow-2.webp"
          ],
          "label": "a quarter to nine"
        },
        {
          "imgs": [
            "assets/img/chip-im-thinking-about-tomorrow-3.webp"
          ],
          "label": "dollars and dimes"
        }
      ],
      "lyrics": [
        {
          "text": "What? What?"
        },
        {
          "text": "What are you doing?"
        },
        {
          "text": "What are you doing now?"
        },
        {
          "text": "Thinking, I'm thinking,"
        },
        {
          "text": "Thinking, I'm thinking,",
          "gapAfter": true
        },
        {
          "text": "What are you thinking about?"
        },
        {
          "text": "I'm thinking about tomorrow, tomorrow, tomorrow."
        },
        {
          "text": "I'm going to take a trip tomorrow."
        },
        {
          "text": "It's going to be a beautiful day,",
          "gapAfter": true
        },
        {
          "text": "Where? Where?"
        },
        {
          "text": "Where are you going?"
        },
        {
          "text": "Where? Where?"
        },
        {
          "text": "Where are you going?"
        },
        {
          "text": "I'm going to see a friend of mine.",
          "gapAfter": true
        },
        {
          "text": "When? When?"
        },
        {
          "text": "When are you leaving?"
        },
        {
          "text": "I'm leaving at a quarter to nine,",
          "gapAfter": true
        },
        {
          "text": "How long does it take to get there, to get there, to get there?"
        },
        {
          "text": "How long does it take to get there?"
        },
        {
          "text": "A long, long time."
        },
        {
          "text": "It takes 14 years, 7 months, 13 hours and a minute and a half."
        },
        {
          "text": "14 years, 7 months, 13 hours and a minute and a half.",
          "gapAfter": true
        },
        {
          "text": "How long does it take to get there?"
        },
        {
          "text": "A long, long time.",
          "gapAfter": true
        },
        {
          "text": "How much does it cost to get there?"
        },
        {
          "text": "How much does it cost to get there?"
        },
        {
          "text": "It costs a lot, it costs a lot."
        },
        {
          "text": "It costs 14 dollars, 7 dimes, 13 nickels and a penny."
        },
        {
          "text": "14 dollars, 7 dimes, 13 nickels and a penny."
        }
      ],
      "sentences": [
        "What are you doing?",
        "Where are you going?",
        "When are you leaving?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_im_thinking_about_tomorrow_1.mp3",
        "assets/audio/sent_im_thinking_about_tomorrow_2.mp3",
        "assets/audio/sent_im_thinking_about_tomorrow_3.mp3"
      ],
      "grammar": {
        "title": "What · Where · When · How long · How much",
        "lines": [
          "What 무엇 · Where 어디 · When 언제",
          "How long 얼마나 오래 · How much 얼마",
          "going to → gonna"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "wh-match",
            "title": "Read & Match · 질문하는 말",
            "hint": "질문하는 말과 뜻을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "What",
                "right": "무엇"
              },
              {
                "left": "Where",
                "right": "어디"
              },
              {
                "left": "When",
                "right": "언제"
              },
              {
                "left": "Who",
                "right": "누구"
              },
              {
                "left": "How long",
                "right": "얼마나 오래"
              },
              {
                "left": "How much",
                "right": "얼마"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "wh-quiz",
            "title": "What? Where? When?",
            "hint": "알맞은 의문사를 골라 보세요.",
            "questions": [
              {
                "q": "___ are you doing?",
                "opts": [
                  "What",
                  "Where",
                  "When"
                ],
                "answer": "What"
              },
              {
                "q": "___ are you going?",
                "opts": [
                  "What",
                  "Where",
                  "When"
                ],
                "answer": "Where"
              },
              {
                "q": "___ are you leaving? (언제 떠니?)",
                "opts": [
                  "When",
                  "Where",
                  "What"
                ],
                "answer": "When"
              },
              {
                "q": "going to → 줄여서?",
                "opts": [
                  "gonna",
                  "wanna"
                ],
                "answer": "gonna"
              },
              {
                "q": "It ___ 14 dollars. (비용은 14달러)",
                "opts": [
                  "costs",
                  "takes"
                ],
                "answer": "costs"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 내일 가고 싶은 곳도 그려 보세요.",
            "words": [
              "What are you doing?",
              "Where are you going?",
              "When are you leaving?"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "i-like-my-friends",
      "kind": "CHANT",
      "badge": "CHANT 28",
      "title": "I Like My Friends",
      "topic": "같은 생각 · So do I. / Neither do I.",
      "page": "Book 2 · p.28–31",
      "accent": "#0891B2",
      "audio": "assets/audio/i-like-my-friends.mp3",
      "look": "assets/img/look-i-like-my-friends.webp",
      "lookAlt": "I Like My Friends 활동지: 'Make your own valentine.' 발렌타인 카드와 리본(From, To, Be Mine) 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-i-like-my-friends-1.webp"
          ],
          "label": "I like my friends."
        },
        {
          "imgs": [
            "assets/img/chip-i-like-my-friends-2.webp",
            "assets/img/chip-i-like-my-friends-3.webp"
          ],
          "label": "So do I."
        },
        {
          "imgs": [
            "assets/img/chip-i-like-my-friends-4.webp"
          ],
          "label": "I don't like my socks."
        }
      ],
      "lyrics": [
        {
          "text": "I like my friends."
        },
        {
          "text": "So do I.",
          "echo": true
        },
        {
          "text": "I like my old friends,"
        },
        {
          "text": "So do I.",
          "echo": true
        },
        {
          "text": "I like my new friends."
        },
        {
          "text": "So do I,",
          "echo": true
        },
        {
          "text": "I'm happy today."
        },
        {
          "text": "So am I,",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I don't like my friends,"
        },
        {
          "text": "Neither do I,",
          "echo": true
        },
        {
          "text": "I don't like my old friends."
        },
        {
          "text": "Neither do I.",
          "echo": true
        },
        {
          "text": "I don't like my new friends."
        },
        {
          "text": "Neither do I.",
          "echo": true
        },
        {
          "text": "I'm not happy today."
        },
        {
          "text": "Neither am I.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I don't like my socks,"
        },
        {
          "text": "I don't either.",
          "echo": true
        },
        {
          "text": "I don't like my books,"
        },
        {
          "text": "I don't either.",
          "echo": true
        },
        {
          "text": "I don't like my shoes,"
        },
        {
          "text": "I don't either.",
          "echo": true
        },
        {
          "text": "I'm not happy today."
        },
        {
          "text": "I'm not either.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I like my clothes."
        },
        {
          "text": "I do too.",
          "echo": true
        },
        {
          "text": "I like my old clothes,"
        },
        {
          "text": "I do too.",
          "echo": true
        },
        {
          "text": "I like my new clothes."
        },
        {
          "text": "I do too.",
          "echo": true
        },
        {
          "text": "I'm happy today."
        },
        {
          "text": "I am too.",
          "echo": true
        }
      ],
      "sentences": [
        "I like my friends.",
        "So do I.",
        "I don't like my socks.",
        "Neither do I."
      ],
      "sentenceAudio": [
        "assets/audio/sent_i_like_my_friends_1.mp3",
        "assets/audio/sent_i_like_my_friends_2.mp3",
        "assets/audio/sent_i_like_my_friends_3.mp3",
        "assets/audio/sent_i_like_my_friends_4.mp3"
      ],
      "grammar": {
        "title": "So do I. / Neither do I.",
        "lines": [
          "Me, too! 대신 이렇게도 말해요.",
          "I like ~ → So do I.",
          "I don't like ~ → Neither do I.",
          "I'm happy → So am I."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "so-neither",
            "title": "Read & Choose · 같은 생각이에요!",
            "hint": "친구와 같은 생각이에요. 알맞은 대답을 골라 보세요.",
            "questions": [
              {
                "q": "I like pizza.",
                "opts": [
                  "So do I.",
                  "Neither do I."
                ],
                "answer": "So do I."
              },
              {
                "q": "I don't like snakes.",
                "opts": [
                  "So do I.",
                  "Neither do I."
                ],
                "answer": "Neither do I."
              },
              {
                "q": "I like my friends.",
                "opts": [
                  "So do I.",
                  "Neither do I."
                ],
                "answer": "So do I."
              },
              {
                "q": "I don't like rain.",
                "opts": [
                  "So do I.",
                  "Neither do I."
                ],
                "answer": "Neither do I."
              },
              {
                "q": "I'm happy today.",
                "opts": [
                  "So am I.",
                  "Neither am I."
                ],
                "answer": "So am I."
              },
              {
                "q": "I'm not happy today.",
                "opts": [
                  "So am I.",
                  "Neither am I."
                ],
                "answer": "Neither am I."
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "I like my friends.",
              "So do I.",
              "I don't like my socks.",
              "Neither do I."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 좋아하는 친구도 그려 보세요.",
            "words": [
              "I like my friends.",
              "So do I.",
              "I don't like my socks.",
              "Neither do I."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "scaredy-cat",
      "kind": "CHANT",
      "badge": "CHANT 29",
      "title": "Scaredy Cat",
      "topic": "무서움 · I'm afraid of ~ / Turn on the lights!",
      "page": "Book 2 · p.32–35",
      "accent": "#5B4BDB",
      "audio": "assets/audio/scaredy-cat.mp3",
      "look": "assets/img/look-scaredy-cat.webp",
      "lookAlt": "Scaredy Cat 활동지: 'WHAT ARE THEY SCARED OF?' 여러 동물과 무서워하는 아이 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-scaredy-cat-1.webp"
          ],
          "label": "I'm afraid of the dark."
        },
        {
          "imgs": [
            "assets/img/chip-scaredy-cat-2.webp"
          ],
          "label": "the dark"
        },
        {
          "imgs": [
            "assets/img/chip-scaredy-cat-3.webp"
          ],
          "label": "Turn on the lights!"
        }
      ],
      "lyrics": [
        {
          "text": "I'm afraid of the dark."
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "I'm afraid of the dark."
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "I'm scared of the dark."
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "I'm afraid of the dark.",
          "gapAfter": true
        },
        {
          "text": "Turn on the lights!"
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Turn on the lights!"
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Turn on the lights!"
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Turn them on!"
        },
        {
          "text": "Turn them off!",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "Turn them on!"
        },
        {
          "text": "Turn them off!",
          "echo": true
        },
        {
          "text": "Turn them on!"
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "I'm afraid of the dark.",
          "gapAfter": true
        },
        {
          "text": "I'm scared of the dark."
        },
        {
          "text": "She's scared of the dark.",
          "echo": true
        },
        {
          "text": "Scaredy cat!",
          "echo": true
        },
        {
          "text": "Scaredy cat!",
          "echo": true
        },
        {
          "text": "I'm scared of the dark."
        },
        {
          "text": "She's scared of the dark.",
          "echo": true
        },
        {
          "text": "Scaredy cat!",
          "echo": true
        },
        {
          "text": "Scaredy cat!",
          "echo": true
        },
        {
          "text": "Turn on the lights!"
        },
        {
          "text": "Don't be silly.",
          "echo": true
        },
        {
          "text": "Scaredy cat!",
          "echo": true
        },
        {
          "text": "I'm afraid of the dark."
        }
      ],
      "sentences": [
        "I'm afraid of the dark.",
        "Turn on the lights!"
      ],
      "sentenceAudio": [
        "assets/audio/sent_scaredy_cat_1.mp3",
        "assets/audio/sent_scaredy_cat_2.mp3"
      ],
      "grammar": {
        "title": "I'm afraid of ~ · turn on ↔ turn off",
        "lines": [
          "I'm afraid of ~ = I'm scared of ~",
          "(~가 무서워)",
          "turn on 켜다 ↔ turn off 끄다"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "fill",
            "id": "afraid-fill",
            "title": "Read & Write · 문장 완성",
            "hint": "보기에서 골라 문장을 완성해요. 1·2번은 afraid, scared 둘 다 맞아요!",
            "bank": [
              "afraid",
              "scared",
              "on",
              "off"
            ],
            "items": [
              {
                "before": "I'm ",
                "after": " of the dark.",
                "answer": "afraid",
                "answers": [
                  "afraid",
                  "scared"
                ]
              },
              {
                "before": "I'm ",
                "after": " of snakes.",
                "answer": "scared",
                "answers": [
                  "afraid",
                  "scared"
                ]
              },
              {
                "before": "Turn ",
                "after": " the lights!  (켜요)",
                "answer": "on"
              },
              {
                "before": "Turn ",
                "after": " the lights!  (꺼요)",
                "answer": "off"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "scared-quiz",
            "title": "turn on? turn off?",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "I'm afraid of ~ = ?",
                "opts": [
                  "I'm scared of ~",
                  "I'm happy with ~"
                ],
                "answer": "I'm scared of ~"
              },
              {
                "q": "Turn ___ the lights! (켜요)",
                "opts": [
                  "on",
                  "off"
                ],
                "answer": "on"
              },
              {
                "q": "Turn ___ the lights! (꺼요)",
                "opts": [
                  "on",
                  "off"
                ],
                "answer": "off"
              },
              {
                "q": "Don't be silly. = ?",
                "opts": [
                  "별말 씀! (바보 같아!)",
                  "조용히 해!"
                ],
                "answer": "별말 씀! (바보 같아!)"
              },
              {
                "q": "Turn them on! 의 반대말은?",
                "opts": [
                  "Turn them off!",
                  "Turn it on!"
                ],
                "answer": "Turn them off!"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 무서운 것과 안심하게 하는 것도 그려 보세요.",
            "words": [
              "I'm afraid of the dark.",
              "Turn on the lights!",
              "Don't be silly."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "wheres-jack",
      "kind": "CHANT",
      "badge": "CHANT 30",
      "title": "Where's Jack?",
      "topic": "대명사 · he / she / they",
      "page": "Book 2 · p.36–39",
      "accent": "#EA580C",
      "audio": "assets/audio/wheres-jack.mp3",
      "look": "assets/img/look-wheres-jack.webp",
      "lookAlt": "Where's Jack? 활동지: Fourth Street·Main Street·Spring Street 거리 지도와 'Find Grandma's house' 미로 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-wheres-jack-1.webp"
          ],
          "label": "Where's Jack?"
        },
        {
          "imgs": [
            "assets/img/chip-wheres-jack-2.webp"
          ],
          "label": "He's not here."
        },
        {
          "imgs": [
            "assets/img/chip-wheres-jack-3.webp"
          ],
          "label": "asleep in the chair"
        }
      ],
      "lyrics": [
        {
          "text": "Where's Jack?"
        },
        {
          "text": "He's not here.",
          "echo": true
        },
        {
          "text": "Where did he go?"
        },
        {
          "text": "I don't know.",
          "echo": true
        },
        {
          "text": "Where's Mary?"
        },
        {
          "text": "She's not here.",
          "echo": true
        },
        {
          "text": "Where did she go?"
        },
        {
          "text": "I don't know.",
          "echo": true
        },
        {
          "text": "Where are Sue and Bobby?"
        },
        {
          "text": "They're not here.",
          "echo": true
        },
        {
          "text": "Where did they go?"
        },
        {
          "text": "I don't know.",
          "echo": true
        },
        {
          "text": "Where's Mr. Brown?"
        },
        {
          "text": "He's over there.",
          "echo": true
        },
        {
          "text": "Where?"
        },
        {
          "text": "Over there,",
          "echo": true
        },
        {
          "text": "asleep in the chair.",
          "echo": true
        }
      ],
      "sentences": [
        "Where's Jack?",
        "He's not here.",
        "Where did he go?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_wheres_jack_1.mp3",
        "assets/audio/sent_wheres_jack_2.mp3",
        "assets/audio/sent_wheres_jack_3.mp3"
      ],
      "grammar": {
        "title": "he · she · they",
        "lines": [
          "이름을 반복하지 않고 바꿔 불러요.",
          "Jack → he   Mary → she",
          "Sue and Bobby → they"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "sort",
            "id": "pronoun-sort",
            "title": "Read & Write · he, she, they",
            "hint": "이름 대신 바꿔 부를 말을 알맞은 칸을 눌러 골라 보세요.",
            "columns": [
              "he",
              "she",
              "they"
            ],
            "items": [
              {
                "label": "Jack",
                "answer": "he"
              },
              {
                "label": "Mary",
                "answer": "she"
              },
              {
                "label": "Sue and Bobby",
                "answer": "they"
              },
              {
                "label": "Mr. Brown",
                "answer": "he"
              },
              {
                "label": "Jenny",
                "answer": "she"
              },
              {
                "label": "my parents",
                "answer": "they"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "wheres-quiz",
            "title": "Where's ___? Not here!",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "Where's Jack? → ___ not here.",
                "opts": [
                  "He's",
                  "She's",
                  "They're"
                ],
                "answer": "He's"
              },
              {
                "q": "Where's Mary? → ___ not here.",
                "opts": [
                  "She's",
                  "He's",
                  "They're"
                ],
                "answer": "She's"
              },
              {
                "q": "Where are Sue and Bobby? → ___ not here.",
                "opts": [
                  "They're",
                  "He's",
                  "She's"
                ],
                "answer": "They're"
              },
              {
                "q": "Where's Mr. Brown? → He's ___ there.",
                "opts": [
                  "over",
                  "under",
                  "in"
                ],
                "answer": "over"
              },
              {
                "q": "Where did he ___? (어디로 갔어?)",
                "opts": [
                  "go",
                  "goes",
                  "went"
                ],
                "answer": "go"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 잭이 어디 있는지도 그려 보세요.",
            "words": [
              "Where's Jack?",
              "He's not here.",
              "Where did he go?"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "whos-knocking-at-the-door",
      "kind": "SONG",
      "badge": "SONG 31",
      "title": "Who's Knocking at the Door?",
      "topic": "누가 ~해? · Who's ~ing? / am · is · are",
      "page": "Book 2 · p.40–43",
      "accent": "#0F766E",
      "audio": "assets/audio/whos-knocking-at-the-door.mp3",
      "look": "assets/img/look-whos-knocking-at-the-door.webp",
      "lookAlt": "Who's Knocking at the Door? 활동지: 'WHAT ARE THEY DOING?' 노래하고 웃고 우는 아이들 그림",
      "lookCaption": "그림을 보며 노래 내용을 떠올려요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-whos-knocking-at-the-door-1.webp"
          ],
          "label": "Knock, knock!"
        },
        {
          "imgs": [
            "assets/img/chip-whos-knocking-at-the-door-2.webp"
          ],
          "label": "singing"
        },
        {
          "imgs": [
            "assets/img/chip-whos-knocking-at-the-door-3.webp"
          ],
          "label": "laughing"
        },
        {
          "imgs": [
            "assets/img/chip-whos-knocking-at-the-door-4.webp"
          ],
          "label": "crying"
        }
      ],
      "lyrics": [
        {
          "text": "Listen!"
        },
        {
          "text": "What?"
        },
        {
          "text": "Somebody's singing."
        },
        {
          "text": "I hear somebody singing."
        },
        {
          "text": "La, la, la, la, la.",
          "echo": true
        },
        {
          "text": "Listen!"
        },
        {
          "text": "What?"
        },
        {
          "text": "Somebody's laughing."
        },
        {
          "text": "I hear somebody laughing."
        },
        {
          "text": "Ha, ha, ha, ha, ha.",
          "echo": true
        },
        {
          "text": "Listen!"
        },
        {
          "text": "What?"
        },
        {
          "text": "Somebody's giggling."
        },
        {
          "text": "I hear somebody giggling."
        },
        {
          "text": "Hee, hee, hee, hee.",
          "echo": true
        },
        {
          "text": "Listen!"
        },
        {
          "text": "What?"
        },
        {
          "text": "Somebody's crying."
        },
        {
          "text": "I hear somebody crying."
        },
        {
          "text": "Boo-hoo, boo-hoo.",
          "echo": true
        },
        {
          "text": "Listen!"
        },
        {
          "text": "What?",
          "gapAfter": true
        },
        {
          "text": "I hear somebody knocking."
        },
        {
          "text": "Somebody's knocking at the door."
        },
        {
          "text": "Knock, knock.",
          "echo": true
        },
        {
          "text": "Who's singing?"
        },
        {
          "text": "She is."
        },
        {
          "text": "Who's laughing?"
        },
        {
          "text": "He is."
        },
        {
          "text": "Who's giggling?"
        },
        {
          "text": "I am."
        },
        {
          "text": "Who's crying?"
        },
        {
          "text": "They are."
        },
        {
          "text": "I wonder who's knocking"
        },
        {
          "text": "at the door?"
        },
        {
          "text": "Knock, knock.",
          "echo": true
        },
        {
          "text": "Who's there?"
        },
        {
          "text": "Knock, knock.",
          "echo": true
        },
        {
          "text": "Who's there?"
        },
        {
          "text": "Knock, knock.",
          "echo": true
        },
        {
          "text": "Who's there?"
        },
        {
          "text": "I wonder who's knocking"
        },
        {
          "text": "at the door?"
        }
      ],
      "sentences": [
        "Somebody's singing.",
        "Who's singing?",
        "She is."
      ],
      "sentenceAudio": [
        "assets/audio/sent_whos_knocking_at_the_door_1.mp3",
        "assets/audio/sent_whos_knocking_at_the_door_2.mp3",
        "assets/audio/sent_whos_knocking_at_the_door_3.mp3"
      ],
      "grammar": {
        "title": "Who's ~ing? · am / is / are",
        "lines": [
          "Who's ~ing? = 누가 ~하고 있어?",
          "대답: He is. / She is. / I am. / They are.",
          "(주인공에 맞는 짝꿍 be동사)"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "fill",
            "id": "be-fill",
            "title": "Read & Write · am, is, are",
            "hint": "주인공에 알맞은 am, is, are를 써요. 보기는 여러 번 써도 좋아요.",
            "bank": [
              "am",
              "is",
              "are"
            ],
            "items": [
              {
                "before": "I ",
                "after": " singing.",
                "answer": "am"
              },
              {
                "before": "He ",
                "after": " laughing.",
                "answer": "is"
              },
              {
                "before": "She ",
                "after": " crying.",
                "answer": "is"
              },
              {
                "before": "They ",
                "after": " playing.",
                "answer": "are"
              },
              {
                "before": "You ",
                "after": " dancing.",
                "answer": "are"
              },
              {
                "before": "We ",
                "after": " reading.",
                "answer": "are"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "who-quiz",
            "title": "Who's singing?",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "Who's ~ing? = ?",
                "opts": [
                  "누가 ~하고 있어?",
                  "누구야?"
                ],
                "answer": "누가 ~하고 있어?"
              },
              {
                "q": "Who's singing? → ___ is. (그녀)",
                "opts": [
                  "She",
                  "He",
                  "They"
                ],
                "answer": "She"
              },
              {
                "q": "He is laughing. → 주인공은?",
                "opts": [
                  "남자 한 명",
                  "여자 한 명",
                  "여러 명"
                ],
                "answer": "남자 한 명"
              },
              {
                "q": "They ___ playing.",
                "opts": [
                  "are",
                  "is",
                  "am"
                ],
                "answer": "are"
              },
              {
                "q": "I ___ singing.",
                "opts": [
                  "am",
                  "is",
                  "are"
                ],
                "answer": "am"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 노래하는 친구도 그려 보세요.",
            "words": [
              "Somebody's singing.",
              "Who's singing?",
              "She is."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    }
  ]
};
