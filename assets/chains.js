// Source examples in release order within each chain. Turn text and operation names follow the original annotations.
window.MTV_CHAINS = [
  {
    "id": "000028",
    "label": "Mixed forward",
    "type": "mixed_forward",
    "name": "Forest delivery",
    "description": "A felt mole with a blue cap delivers a parcel to a mushroom house.",
    "duration": 15,
    "references": [
      {
        "file": "000027.png",
        "alt": "Green patchwork felt hat",
        "turns": [
          1
        ]
      },
      {
        "file": "000028.png",
        "alt": "Blue ceramic box with gold leaves",
        "turns": [
          2
        ]
      }
    ],
    "turns": [
      {
        "operation": "object replace",
        "content": "Replace the creature's blue knitted beanie with the tall green stitched patchwork felt hat from <Picture 1>.",
        "reference": "000027.png"
      },
      {
        "operation": "object replace",
        "content": "Replace the twine-tied brown paper parcel with the hexagonal blue ceramic box with gold leaf relief from <Picture 1>.",
        "reference": "000028.png"
      },
      {
        "operation": "add",
        "content": "Add a small woven wicker basket backpack onto the brown creature's back."
      },
      {
        "operation": "attribute",
        "content": "Change the red cap of the mushroom where the creature sets the ceramic box to purple felt."
      },
      {
        "operation": "environment edit",
        "content": "Add gentle white snowflakes drifting steadily down through the air across the entire forest scene."
      }
    ]
  },
  {
    "id": "000069",
    "label": "Local forward",
    "type": "local_forward",
    "name": "The workshop",
    "description": "A researcher demonstrates a cork block beside a cream pouch.",
    "duration": 10,
    "references": [
      {
        "file": "000055.png",
        "alt": "Terracotta jar with a wooden lid",
        "turns": [
          3
        ]
      }
    ],
    "turns": [
      {
        "operation": "attribute",
        "content": "Change the mat beneath the cork block to forest-green felt."
      },
      {
        "operation": "attribute",
        "content": "Change the man's shirt to light-grey linen."
      },
      {
        "operation": "object replace",
        "content": "Replace the canvas pouch with the terracotta jar in <Picture 1>.",
        "reference": "000055.png"
      },
      {
        "operation": "spatial transform",
        "content": "Move the lidded jar to the open tabletop on screen-left beside the green felt mat and scale it to two-thirds of its size."
      },
      {
        "operation": "attribute",
        "content": "Give the small jar's ceramic body a glossy cobalt-blue glaze."
      }
    ]
  },
  {
    "id": "000124",
    "label": "Local loop",
    "type": "local_loop",
    "name": "MOON and SUN",
    "description": "A performer stands behind a large sign that reads MOON.",
    "duration": 5,
    "references": [],
    "turns": [
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters."
      },
      {
        "operation": "text edit",
        "content": "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      }
    ]
  },
  {
    "id": "000157",
    "label": "Global forward",
    "type": "global_forward",
    "name": "Mountain yoga",
    "description": "A man practices yoga on a sunlit deck overlooking the mountains.",
    "duration": 10,
    "references": [
      {
        "file": "000064.png",
        "alt": "Oil painting of a village under a swirling sky",
        "turns": [
          3
        ]
      },
      {
        "file": "000065.png",
        "alt": "Watercolor of a snowy landscape",
        "turns": [
          5
        ]
      }
    ],
    "turns": [
      {
        "operation": "lighting edit",
        "content": "Change the lighting across the outdoor mountain deck to soft, cool overcast diffused daylight with gentle, even shadows."
      },
      {
        "operation": "environment edit",
        "content": "While keeping the soft overcast diffused daylight, add a gentle drizzle falling across the scene with subtle wet reflections on the wooden deck."
      },
      {
        "operation": "style edit",
        "content": "Transform the entire video into the thick impasto post-impressionist oil painting style and cobalt-blue and warm yellow palette of <Picture 1>, preserving the gentle drizzle and original audio.",
        "reference": "000064.png"
      },
      {
        "operation": "environment edit",
        "content": "Change the weather across the mountains and wooden deck to gentle snowfall with a light dusting of snow on the planks, keeping the impasto oil painting style and original audio."
      },
      {
        "operation": "style edit",
        "content": "While keeping the gentle light snowfall, replace the oil painting look with the soft painterly watercolor illustration style and cool blue-purple moonlit palette of <Picture 1>.",
        "reference": "000065.png"
      }
    ]
  },
  {
    "id": "000223",
    "label": "Global loop",
    "type": "global_loop",
    "name": "Waterfront studio",
    "description": "A man speaks into a microphone beside a waterfront window.",
    "duration": 10,
    "references": [
      {
        "file": "000072.png",
        "alt": "Pop-art city skyline with a river and a bridge",
        "turns": [
          1,
          3,
          5
        ]
      }
    ],
    "turns": [
      {
        "operation": "style edit",
        "content": "Transform the entire video into the pop-art comic style of <Picture 1>, with bold black ink outlines, bright flat colors, and halftone dots.",
        "reference": "000072.png"
      },
      {
        "operation": "style edit",
        "content": "Render the entire video as a natural real-world live-action video with warm indoor studio light and cool twilight waterfront views outside."
      },
      {
        "operation": "style edit",
        "content": "Apply the pop-art comic style from <Picture 1> across the entire video, giving all surfaces thick black ink lines, vibrant primary colors, and crisp halftone dots.",
        "reference": "000072.png"
      },
      {
        "operation": "style edit",
        "content": "Change the entire video into a natural real-world live-action video showing true-to-life skin, suit, and metal textures under soft twilight studio lighting."
      },
      {
        "operation": "style edit",
        "content": "Stylize the entire video into the vintage pop-art comic look of <Picture 1>, with heavy black contours, vivid flat colors, and patterned halftone shading.",
        "reference": "000072.png"
      }
    ]
  },
  {
    "id": "000299",
    "label": "Audio forward",
    "type": "audio_forward",
    "name": "Guitar on a train",
    "description": "A passenger plays an acoustic guitar as snowy mountains pass the window.",
    "duration": 10,
    "references": [],
    "turns": [
      {
        "operation": "background music edit",
        "content": "Replace the train rumble ambience bed with rain on a window, keeping the rest unchanged."
      },
      {
        "operation": "sound effect edit",
        "content": "Add a train whistle at 1.8 seconds as the train moves, keeping the rest unchanged."
      },
      {
        "operation": "sound effect edit",
        "content": "Add the train brakes screeching from 4.0 to 6.0 seconds, keeping the rest unchanged."
      },
      {
        "operation": "sound effect edit",
        "content": "Add a station announcement chime from 6.8 to 8.3 seconds, keeping the rest unchanged."
      },
      {
        "operation": "background music edit",
        "content": "Replace the ambience bed with wind outside the window, keeping the rest unchanged."
      }
    ]
  },
  {
    "id": "000341",
    "label": "Audio-visual forward",
    "type": "av_mixed_forward",
    "name": "Coastal drive",
    "description": "A green sports car travels along a coastal road.",
    "duration": 5,
    "references": [],
    "turns": [
      {
        "operation": "text edit",
        "content": "Add the word \"RACE\" in bold white letters on the side door of the green sports car."
      },
      {
        "operation": "background music edit",
        "content": "Add an upbeat electronic racing music track to the background audio while keeping the car engine sound."
      },
      {
        "operation": "spatial transform",
        "content": "Scale down the green sports car with the word \"RACE\" on its door into a miniature half-scale car fully visible on the road, preserving the scenery and audio."
      },
      {
        "operation": "sound effect edit",
        "content": "Add the loud sound of tires screeching to the audio track, overlapping with the engine and music."
      },
      {
        "operation": "motion edit",
        "content": "Make the miniature green sports car with the word \"RACE\" on its door swerve left and right within the asphalt lane as it drives forward, preserving all audio."
      }
    ]
  }
];
