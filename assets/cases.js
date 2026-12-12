// Original turn instructions. Keep scores are [delta MS-SSIM, log-Mel L1] before MP4 export, ordered as in results.js.
window.MTV_CASES = {
  "normal": [
    {
      "name": "Wooden animals",
      "kind": "Forward",
      "bench": "MTVEdit-Bench-H3",
      "id": "000196",
      "path": "assets/media/normal/h3-000196",
      "instructions": [
        "Replace the palm-sized wooden duck figurine on the presenter's left palm with a wooden rabbit figurine in the same spot.",
        "Replace the wooden rabbit figurine on the presenter's left palm with a wooden fox figurine in the same spot.",
        "Replace the wooden fox figurine on the presenter's left palm with a wooden turtle figurine in the same spot.",
        "Replace the wooden turtle figurine on the presenter's left palm with a wooden elephant figurine in the same spot.",
        "Replace the wooden elephant figurine on the presenter's left palm with a wooden owl figurine in the same spot.",
        "Replace the wooden owl figurine on the presenter's left palm with a wooden cat figurine in the same spot.",
        "Replace the wooden cat figurine on the presenter's left palm with a wooden seal figurine in the same spot.",
        "Replace the wooden seal figurine on the presenter's left palm with a wooden squirrel figurine in the same spot.",
        "Replace the wooden squirrel figurine on the presenter's left palm with a wooden frog figurine in the same spot.",
        "Replace the wooden frog figurine on the presenter's left palm with a wooden penguin figurine in the same spot."
      ]
    },
    {
      "name": "Lettering",
      "kind": "Loop",
      "bench": "MTVEdit-Bench",
      "id": "000124",
      "path": "assets/media/normal/bench-000124",
      "instructions": [
        "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"S U N\" in widely spaced black uppercase letters.",
        "Change the foreground sign to read \"M O O N\" in widely spaced black uppercase letters."
      ]
    },
    {
      "name": "Coffee cup",
      "kind": "Forward",
      "bench": "MTVEdit-Bench-H3",
      "id": "000012",
      "path": "assets/media/normal/h3-000012",
      "instructions": [
        "Change the ceramic cup color from white to matte black.",
        "Add a small round wooden coaster under the matte black cup.",
        "Change the matte black cup color to terracotta red.",
        "Remove the wooden coaster from under the cup.",
        "Change the terracotta red cup to white.",
        "Add a silver teaspoon on the wooden table to the left of the white cup.",
        "Replace the silver teaspoon with two whole coffee beans on the table.",
        "Change the white ceramic cup to a clear glass mug.",
        "Replace the clear glass mug back with the original white ceramic cup.",
        "Remove the two coffee beans from the wooden table."
      ]
    },
    {
      "name": "At the fountain",
      "kind": "Loop",
      "bench": "MTVEdit-Bench-H3",
      "id": "000142",
      "path": "assets/media/normal/h3-000142",
      "instructions": [
        "Place a blue rubber ring on the fountain rim to the left of the dog.",
        "Remove the blue rubber ring on the fountain rim to the left of the dog.",
        "Place a blue rubber ring on the fountain rim to the left of the dog.",
        "Remove the blue rubber ring on the fountain rim to the left of the dog.",
        "Place a blue rubber ring on the fountain rim to the left of the dog.",
        "Remove the blue rubber ring on the fountain rim to the left of the dog.",
        "Place a blue rubber ring on the fountain rim to the left of the dog.",
        "Remove the blue rubber ring on the fountain rim to the left of the dog.",
        "Place a blue rubber ring on the fountain rim to the left of the dog.",
        "Remove the blue rubber ring on the fountain rim to the left of the dog."
      ]
    },
    {
      "name": "Winter outfit",
      "kind": "Forward",
      "bench": "MTVEdit-Bench-H3",
      "id": "000022",
      "path": "assets/media/normal/h3-000022",
      "instructions": [
        "Change the red scarf to navy blue.",
        "Change the dark grey coat to camel.",
        "Add black-framed glasses to the man's face.",
        "Replace the black-framed glasses with gold wire-rim glasses.",
        "Remove the gold wire-rim glasses.",
        "Add a dark grey beanie on the man's head.",
        "Change the dark grey beanie to burgundy.",
        "Remove the burgundy beanie.",
        "Change the camel coat to dark grey.",
        "Change the navy blue scarf to red."
      ]
    },
    {
      "name": "Dessert models",
      "kind": "Forward",
      "bench": "MTVEdit-Bench-H3",
      "id": "000200",
      "path": "assets/media/normal/h3-000200",
      "instructions": [
        "Replace the palm-sized model of a chocolate cupcake on the presenter's left palm with a model of a lemon tart in the same spot.",
        "Replace the model of a lemon tart on the presenter's left palm with a model of a waffle cone in the same spot.",
        "Replace the model of a waffle cone on the presenter's left palm with a model of a strawberry cake slice in the same spot.",
        "Replace the model of a strawberry cake slice on the presenter's left palm with a model of a glazed doughnut in the same spot.",
        "Replace the model of a glazed doughnut on the presenter's left palm with a model of a cherry pie in the same spot.",
        "Replace the model of a cherry pie on the presenter's left palm with a model of a chocolate eclair in the same spot.",
        "Replace the model of a chocolate eclair on the presenter's left palm with a model of a pancake stack in the same spot.",
        "Replace the model of a pancake stack on the presenter's left palm with a model of a cream puff in the same spot.",
        "Replace the model of a cream puff on the presenter's left palm with a model of a vanilla pudding in the same spot.",
        "Replace the model of a vanilla pudding on the presenter's left palm with a model of a fruit parfait in the same spot."
      ]
    }
  ],
  "keep": [
    {
      "name": "Rabbit",
      "kind": "Keep",
      "bench": "MTVEdit-Bench-H3",
      "id": "000113",
      "path": "assets/media/keep/h3-000113",
      "instructions": [
        "Keep the video and its soundtrack unchanged."
      ],
      "fidelity": [
        [
          [
            -0.1503,
            0.356
          ],
          [
            -0.2606,
            0.6007
          ],
          [
            -0.3415,
            0.8968
          ],
          [
            -0.4022,
            1.189
          ],
          [
            -0.6202,
            1.414
          ],
          [
            -0.6445,
            1.5178
          ],
          [
            -0.6827,
            1.5799
          ],
          [
            -0.6906,
            1.6466
          ],
          [
            -0.7013,
            1.7302
          ],
          [
            -0.7001,
            1.8111
          ]
        ],
        [
          [
            -0.1909,
            0.3723
          ],
          [
            -0.3251,
            0.6245
          ],
          [
            -0.4201,
            0.9078
          ],
          [
            -0.488,
            1.2254
          ],
          [
            -0.5379,
            1.4247
          ],
          [
            -0.5796,
            1.5165
          ],
          [
            -0.6148,
            1.6032
          ],
          [
            -0.645,
            1.6784
          ],
          [
            -0.6714,
            1.7557
          ],
          [
            -0.6911,
            1.8804
          ]
        ],
        [
          [
            -0.0069,
            0.1085
          ],
          [
            -0.0127,
            0.1743
          ],
          [
            -0.0179,
            0.2236
          ],
          [
            -0.0233,
            0.273
          ],
          [
            -0.0289,
            0.3143
          ],
          [
            -0.0351,
            0.3516
          ],
          [
            -0.0417,
            0.39
          ],
          [
            -0.0488,
            0.4257
          ],
          [
            -0.0563,
            0.4543
          ],
          [
            -0.0642,
            0.4877
          ]
        ]
      ]
    },
    {
      "name": "Fishing boat",
      "kind": "Keep",
      "bench": "MTVEdit-Bench-H3",
      "id": "000108",
      "path": "assets/media/keep/h3-000108",
      "instructions": [
        "Keep the video and its soundtrack unchanged."
      ],
      "fidelity": [
        [
          [
            -0.8452,
            0.4215
          ],
          [
            -0.8562,
            0.6508
          ],
          [
            -0.8642,
            0.9735
          ],
          [
            -0.8203,
            1.2569
          ],
          [
            -0.8485,
            1.4542
          ],
          [
            -0.8207,
            1.6428
          ],
          [
            -0.8536,
            1.8122
          ],
          [
            -0.8372,
            1.9041
          ],
          [
            -0.8428,
            1.9526
          ],
          [
            -0.8447,
            2.0012
          ]
        ],
        [
          [
            -0.2326,
            0.5168
          ],
          [
            -0.3962,
            0.9772
          ],
          [
            -0.4084,
            1.3142
          ],
          [
            -0.453,
            1.5389
          ],
          [
            -0.8426,
            1.6826
          ],
          [
            -0.8458,
            1.7534
          ],
          [
            -0.8506,
            1.7719
          ],
          [
            -0.856,
            1.7803
          ],
          [
            -0.8682,
            1.7964
          ],
          [
            -0.856,
            1.8332
          ]
        ],
        [
          [
            -0.0082,
            0.141
          ],
          [
            -0.0159,
            0.2158
          ],
          [
            -0.0228,
            0.266
          ],
          [
            -0.0296,
            0.3094
          ],
          [
            -0.0365,
            0.3475
          ],
          [
            -0.0436,
            0.3758
          ],
          [
            -0.0508,
            0.3963
          ],
          [
            -0.0583,
            0.4202
          ],
          [
            -0.0661,
            0.4522
          ],
          [
            -0.0742,
            0.476
          ]
        ]
      ]
    },
    {
      "name": "Tea by the window",
      "kind": "Keep",
      "bench": "MTVEdit-Bench-H3",
      "id": "000041",
      "path": "assets/media/keep/h3-000041",
      "instructions": [
        "Keep the video and its soundtrack unchanged."
      ],
      "fidelity": [
        [
          [
            -0.0602,
            0.3487
          ],
          [
            -0.1543,
            0.5368
          ],
          [
            -0.2594,
            0.7471
          ],
          [
            -0.2738,
            1.0568
          ],
          [
            -0.2561,
            1.3181
          ],
          [
            -0.32,
            1.4769
          ],
          [
            -0.3954,
            1.6472
          ],
          [
            -0.367,
            1.7512
          ],
          [
            -0.4235,
            1.951
          ],
          [
            -0.7929,
            2.1007
          ]
        ],
        [
          [
            -0.0632,
            0.344
          ],
          [
            -0.1001,
            0.5412
          ],
          [
            -0.204,
            0.7826
          ],
          [
            -0.318,
            1.04
          ],
          [
            -0.412,
            1.2641
          ],
          [
            -0.4874,
            1.402
          ],
          [
            -0.5428,
            1.5657
          ],
          [
            -0.585,
            1.7259
          ],
          [
            -0.6156,
            1.8674
          ],
          [
            -0.7738,
            2.0945
          ]
        ],
        [
          [
            -0.007,
            0.1016
          ],
          [
            -0.0121,
            0.1801
          ],
          [
            -0.0163,
            0.2307
          ],
          [
            -0.0208,
            0.272
          ],
          [
            -0.0257,
            0.3147
          ],
          [
            -0.0312,
            0.3451
          ],
          [
            -0.0372,
            0.3774
          ],
          [
            -0.0437,
            0.4102
          ],
          [
            -0.0508,
            0.4331
          ],
          [
            -0.0584,
            0.4682
          ]
        ]
      ]
    },
    {
      "name": "Clay tortoise",
      "kind": "Keep",
      "bench": "MTVEdit-Bench",
      "id": "000145",
      "path": "assets/media/keep/bench-000145",
      "instructions": [
        "Keep the video and its soundtrack unchanged."
      ],
      "fidelity": [
        [
          [
            -0.0663,
            0.4659
          ],
          [
            -0.5076,
            0.7045
          ],
          [
            -0.5239,
            0.9567
          ],
          [
            -0.5453,
            1.2184
          ],
          [
            -0.5644,
            1.4161
          ],
          [
            -0.5846,
            1.5523
          ],
          [
            -0.6064,
            1.6283
          ],
          [
            -0.6196,
            1.683
          ],
          [
            -0.6441,
            1.7112
          ],
          [
            -0.6647,
            1.7366
          ]
        ],
        [
          [
            -0.0737,
            0.4923
          ],
          [
            -0.1248,
            0.7729
          ],
          [
            -0.1779,
            1.1319
          ],
          [
            -0.2317,
            1.414
          ],
          [
            -0.2732,
            1.5703
          ],
          [
            -0.3138,
            1.6037
          ],
          [
            -0.4835,
            1.6065
          ],
          [
            -0.5023,
            1.5751
          ],
          [
            -0.5218,
            1.5388
          ],
          [
            -0.5392,
            1.5401
          ]
        ],
        [
          [
            -0.0054,
            0.1385
          ],
          [
            -0.01,
            0.2242
          ],
          [
            -0.0143,
            0.2936
          ],
          [
            -0.0193,
            0.3548
          ],
          [
            -0.0247,
            0.3981
          ],
          [
            -0.031,
            0.4431
          ],
          [
            -0.038,
            0.4835
          ],
          [
            -0.0456,
            0.5199
          ],
          [
            -0.0542,
            0.5615
          ],
          [
            -0.0637,
            0.6067
          ]
        ]
      ]
    },
    {
      "name": "Woodworker",
      "kind": "Keep",
      "bench": "MTVEdit-Bench",
      "id": "000093",
      "path": "assets/media/keep/bench-000093",
      "instructions": [
        "Keep the video and its soundtrack unchanged."
      ],
      "fidelity": [
        [
          [
            -0.0295,
            0.487
          ],
          [
            -0.0882,
            0.7305
          ],
          [
            -0.1504,
            0.9949
          ],
          [
            -0.208,
            1.2741
          ],
          [
            -0.5378,
            1.5398
          ],
          [
            -0.5541,
            1.6771
          ],
          [
            -0.57,
            1.7584
          ],
          [
            -0.6376,
            1.7619
          ],
          [
            -0.6777,
            1.7401
          ],
          [
            -0.6915,
            1.7271
          ]
        ],
        [
          [
            -0.0309,
            0.5015
          ],
          [
            -0.0846,
            0.7627
          ],
          [
            -0.1479,
            1.0366
          ],
          [
            -0.2062,
            1.3402
          ],
          [
            -0.2581,
            1.5844
          ],
          [
            -0.3042,
            1.6873
          ],
          [
            -0.3455,
            1.6953
          ],
          [
            -0.385,
            1.659
          ],
          [
            -0.4195,
            1.6224
          ],
          [
            -0.4575,
            1.6088
          ]
        ],
        [
          [
            -0.004,
            0.1782
          ],
          [
            -0.0068,
            0.28
          ],
          [
            -0.0094,
            0.3303
          ],
          [
            -0.0123,
            0.3711
          ],
          [
            -0.0156,
            0.4053
          ],
          [
            -0.0192,
            0.4365
          ],
          [
            -0.0234,
            0.4688
          ],
          [
            -0.0281,
            0.4941
          ],
          [
            -0.0335,
            0.523
          ],
          [
            -0.0393,
            0.5476
          ]
        ]
      ]
    }
  ]
};
