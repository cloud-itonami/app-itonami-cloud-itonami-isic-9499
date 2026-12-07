// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-9499 :: physics.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499",
  "relativePath": "physics.edn",
  "sourceSha256": "9d23530954aade468b9c5341452111484b8b0f563317b8fa40d5c862bca55b6a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:41:48.121Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PhysicsRecord",
  "PhysicsCasesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":a-max-mps2",
    "keyKind": "keyword",
    "localName": "a-max-mps2",
    "osdkProperty": "aMaxMps2",
    "occurrences": 1
  },
  {
    "ednKey": ":basis",
    "keyKind": "keyword",
    "localName": "basis",
    "osdkProperty": "basis",
    "occurrences": 2
  },
  {
    "ednKey": ":boundary",
    "keyKind": "keyword",
    "localName": "boundary",
    "osdkProperty": "boundary",
    "occurrences": 2
  },
  {
    "ednKey": ":brake-decel-mps2",
    "keyKind": "keyword",
    "localName": "brake-decel-mps2",
    "osdkProperty": "brakeDecelMps2",
    "occurrences": 1
  },
  {
    "ednKey": ":cases",
    "keyKind": "keyword",
    "localName": "cases",
    "osdkProperty": "cases",
    "occurrences": 1
  },
  {
    "ednKey": ":cog-height-m",
    "keyKind": "keyword",
    "localName": "cog-height-m",
    "osdkProperty": "cogHeightM",
    "occurrences": 1
  },
  {
    "ednKey": ":crr",
    "keyKind": "keyword",
    "localName": "crr",
    "osdkProperty": "crr",
    "occurrences": 1
  },
  {
    "ednKey": ":distance-m",
    "keyKind": "keyword",
    "localName": "distance-m",
    "osdkProperty": "distanceM",
    "occurrences": 1
  },
  {
    "ednKey": ":drive-force-n",
    "keyKind": "keyword",
    "localName": "drive-force-n",
    "osdkProperty": "driveForceN",
    "occurrences": 1
  },
  {
    "ednKey": ":from",
    "keyKind": "keyword",
    "localName": "from",
    "osdkProperty": "from",
    "occurrences": 1
  },
  {
    "ednKey": ":hi",
    "keyKind": "keyword",
    "localName": "hi",
    "osdkProperty": "hi",
    "occurrences": 2
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 2
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 2
  },
  {
    "ednKey": ":l1-m",
    "keyKind": "keyword",
    "localName": "l1-m",
    "osdkProperty": "l1M",
    "occurrences": 1
  },
  {
    "ednKey": ":l2-m",
    "keyKind": "keyword",
    "localName": "l2-m",
    "osdkProperty": "l2M",
    "occurrences": 1
  },
  {
    "ednKey": ":limit",
    "keyKind": "keyword",
    "localName": "limit",
    "osdkProperty": "limit",
    "occurrences": 2
  },
  {
    "ednKey": ":lo",
    "keyKind": "keyword",
    "localName": "lo",
    "osdkProperty": "lo",
    "occurrences": 2
  },
  {
    "ednKey": ":m1-kg",
    "keyKind": "keyword",
    "localName": "m1-kg",
    "osdkProperty": "m1Kg",
    "occurrences": 1
  },
  {
    "ednKey": ":m2-kg",
    "keyKind": "keyword",
    "localName": "m2-kg",
    "osdkProperty": "m2Kg",
    "occurrences": 1
  },
  {
    "ednKey": ":mass-kg",
    "keyKind": "keyword",
    "localName": "mass-kg",
    "osdkProperty": "massKg",
    "occurrences": 1
  },
  {
    "ednKey": ":max",
    "keyKind": "keyword",
    "localName": "max",
    "osdkProperty": "max",
    "occurrences": 2
  },
  {
    "ednKey": ":max-time-s",
    "keyKind": "keyword",
    "localName": "max-time-s",
    "osdkProperty": "maxTimeS",
    "occurrences": 1
  },
  {
    "ednKey": ":param",
    "keyKind": "keyword",
    "localName": "param",
    "osdkProperty": "param",
    "occurrences": 2
  },
  {
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 2
  },
  {
    "ednKey": ":payload-cog-height-m",
    "keyKind": "keyword",
    "localName": "payload-cog-height-m",
    "osdkProperty": "payloadCogHeightM",
    "occurrences": 1
  },
  {
    "ednKey": ":payload-kg",
    "keyKind": "keyword",
    "localName": "payload-kg",
    "osdkProperty": "payloadKg",
    "occurrences": 1
  },
  {
    "ednKey": ":physics/schema",
    "keyKind": "keyword",
    "namespace": "physics",
    "localName": "schema",
    "osdkProperty": "physicsSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure",
    "keyKind": "keyword",
    "localName": "procedure",
    "osdkProperty": "procedure",
    "occurrences": 2
  },
  {
    "ednKey": ":quantity",
    "keyKind": "keyword",
    "localName": "quantity",
    "osdkProperty": "quantity",
    "occurrences": 2
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":steps",
    "keyKind": "keyword",
    "localName": "steps",
    "osdkProperty": "steps",
    "occurrences": 1
  },
  {
    "ednKey": ":support-half-length-m",
    "keyKind": "keyword",
    "localName": "support-half-length-m",
    "osdkProperty": "supportHalfLengthM",
    "occurrences": 1
  },
  {
    "ednKey": ":sweep",
    "keyKind": "keyword",
    "localName": "sweep",
    "osdkProperty": "sweep",
    "occurrences": 2
  },
  {
    "ednKey": ":to",
    "keyKind": "keyword",
    "localName": "to",
    "osdkProperty": "to",
    "occurrences": 1
  },
  {
    "ednKey": ":v-max-mps",
    "keyKind": "keyword",
    "localName": "v-max-mps",
    "osdkProperty": "vMaxMps",
    "occurrences": 1
  },
  {
    "ednKey": ":values",
    "keyKind": "keyword",
    "localName": "values",
    "osdkProperty": "values",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "PhysicsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#root",
      "physicsSchema": "itonami.physical-ai.spec.v1",
      "repo": "cloud-itonami/cloud-itonami-isic-9499",
      "cases": "[{\":id\":\":magazine-bundle-onto-pallet\",\":kind\":\":manipulator\",\":procedure\":\"arm swings a 10 kg bundle of wrapped member magazines from the infeed conveyor onto the pallet stack; the sweep is how fast the move is made\",\":params\":{\":l1-m\":0.55,\":l2-m\":0.5,\":m1-kg\":6,\":m2-kg\":4.5,\":payload-kg\":10,\":from\":[0.7,0.3],\":to\":[0.2,0.8],\":steps\":500},\":sweep\":{\":param\":\":duration-s\",\":values\":[0.6,0.8,1,1.5,2,3]},\":quantity\":\":peak-tau1-nm\",\":limit\":{\":max\":150,\":basis\":\"estimate: peak shoulder torque of a 15 kg-payload-class palletising arm\"},\":boundary\":{\":lo\":0.3,\":hi\":5}},{\":id\":\":pallet-to-dispatch-bay\",\":kind\":\":transport\",\":procedure\":\"autonomous pallet mover carries the loaded pallet of magazine bundles from the mailing room to the dispatch bay\",\":params\":{\":mass-kg\":150,\":distance-m\":50,\":v-max-mps\":1,\":a-max-mps2\":0.4,\":brake-decel-mps2\":0.6,\":drive-force-n\":300,\":crr\":0.015,\":cog-height-m\":0.25,\":support-half-length-m\":0.5,\":payload-cog-height-m\":0.8,\":max-time-s\":1800},\":sweep\":{\":param\":\":payload-kg\",\":values\":[200,400,600,800,1000,1200]},\":quantity\":\":cycle-time-s\",\":limit\":{\":max\":70,\":basis\":\"estimate: one mailing-room-to-dispatch leg inside the carrier's collection slot\"},\":boundary\":{\":lo\":50,\":hi\":3000}}]"
    }
  },
  {
    "objectApiName": "PhysicsCasesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#:cases[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#:cases[0]",
      "id": ":magazine-bundle-onto-pallet",
      "kind": ":manipulator",
      "procedure": "arm swings a 10 kg bundle of wrapped member magazines from the infeed conveyor onto the pallet stack; the sweep is how fast the move is made",
      "params": "{\":l1-m\":0.55,\":l2-m\":0.5,\":m1-kg\":6,\":m2-kg\":4.5,\":payload-kg\":10,\":from\":[0.7,0.3],\":to\":[0.2,0.8],\":steps\":500}",
      "sweep": "{\":param\":\":duration-s\",\":values\":[0.6,0.8,1,1.5,2,3]}",
      "quantity": ":peak-tau1-nm",
      "limit": "{\":max\":150,\":basis\":\"estimate: peak shoulder torque of a 15 kg-payload-class palletising arm\"}",
      "boundary": "{\":lo\":0.3,\":hi\":5}"
    }
  },
  {
    "objectApiName": "PhysicsCasesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#:cases[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::physics.edn#:cases[1]",
      "id": ":pallet-to-dispatch-bay",
      "kind": ":transport",
      "procedure": "autonomous pallet mover carries the loaded pallet of magazine bundles from the mailing room to the dispatch bay",
      "params": "{\":mass-kg\":150,\":distance-m\":50,\":v-max-mps\":1,\":a-max-mps2\":0.4,\":brake-decel-mps2\":0.6,\":drive-force-n\":300,\":crr\":0.015,\":cog-height-m\":0.25,\":support-half-length-m\":0.5,\":payload-cog-height-m\":0.8,\":max-time-s\":1800}",
      "sweep": "{\":param\":\":payload-kg\",\":values\":[200,400,600,800,1000,1200]}",
      "quantity": ":cycle-time-s",
      "limit": "{\":max\":70,\":basis\":\"estimate: one mailing-room-to-dispatch leg inside the carrier's collection slot\"}",
      "boundary": "{\":lo\":50,\":hi\":3000}"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "physics",
          "name": "schema"
        },
        "itonami.physical-ai.spec.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "repo"
        },
        "cloud-itonami/cloud-itonami-isic-9499"
      ],
      [
        {
          "$edn": "kw",
          "name": "cases"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "magazine-bundle-onto-pallet"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "manipulator"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "procedure"
                  },
                  "arm swings a 10 kg bundle of wrapped member magazines from the infeed conveyor onto the pallet stack; the sweep is how fast the move is made"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "l1-m"
                        },
                        0.55
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "l2-m"
                        },
                        0.5
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "m1-kg"
                        },
                        6
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "m2-kg"
                        },
                        4.5
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "payload-kg"
                        },
                        10
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "from"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0.7,
                            0.3
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "to"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0.2,
                            0.8
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "steps"
                        },
                        500
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sweep"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "param"
                        },
                        {
                          "$edn": "kw",
                          "name": "duration-s"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "values"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            0.6,
                            0.8,
                            1,
                            1.5,
                            2,
                            3
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  {
                    "$edn": "kw",
                    "name": "peak-tau1-nm"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "limit"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "max"
                        },
                        150
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        "estimate: peak shoulder torque of a 15 kg-payload-class palletising arm"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "boundary"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "lo"
                        },
                        0.3
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "hi"
                        },
                        5
                      ]
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "pallet-to-dispatch-bay"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "transport"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "procedure"
                  },
                  "autonomous pallet mover carries the loaded pallet of magazine bundles from the mailing room to the dispatch bay"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "mass-kg"
                        },
                        150
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "distance-m"
                        },
                        50
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "v-max-mps"
                        },
                        1
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "a-max-mps2"
                        },
                        0.4
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "brake-decel-mps2"
                        },
                        0.6
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "drive-force-n"
                        },
                        300
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "crr"
                        },
                        0.015
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cog-height-m"
                        },
                        0.25
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "support-half-length-m"
                        },
                        0.5
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "payload-cog-height-m"
                        },
                        0.8
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "max-time-s"
                        },
                        1800
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sweep"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "param"
                        },
                        {
                          "$edn": "kw",
                          "name": "payload-kg"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "values"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            200,
                            400,
                            600,
                            800,
                            1000,
                            1200
                          ]
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "quantity"
                  },
                  {
                    "$edn": "kw",
                    "name": "cycle-time-s"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "limit"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "max"
                        },
                        70
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "basis"
                        },
                        "estimate: one mailing-room-to-dispatch leg inside the carrier's collection slot"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "boundary"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "lo"
                        },
                        50
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "hi"
                        },
                        3000
                      ]
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
