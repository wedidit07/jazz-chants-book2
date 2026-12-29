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
    }
  ]
};
