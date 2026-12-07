// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-9499 :: hermes/profiles/iryo-taima-advocacy/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499",
  "relativePath": "hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
  "sourceSha256": "83050ad21ef7102afde7f342b02cf6cad7e1c648aad378d57e7375f0937d8fe8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:41:48.121Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "IryoTaimaAdvocacyYakuwariRecord",
  "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
  "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 11
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 11
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 6
  },
  {
    "ednKey": ":runner",
    "keyKind": "keyword",
    "localName": "runner",
    "osdkProperty": "runner",
    "occurrences": 1
  },
  {
    "ednKey": ":weight",
    "keyKind": "keyword",
    "localName": "weight",
    "osdkProperty": "weight",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/capabilities",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "capabilities",
    "osdkProperty": "yakuwariCapabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#root",
      "yakuwariId": ":iryo-taima-advocacy",
      "yakuwariCapabilities": "[{\":capability\":\":read_public_sources\",\":decision\":\":autonomous\",\":note\":\"public government, legislature, regulator and peer-reviewed sources only\"},{\":capability\":\":draft_post\",\":decision\":\":autonomous\"},{\":capability\":\":post_aozora\",\":decision\":\":autonomous\",\":note\":\"only through scripts/aozora_post.py, which refuses any draft post_guard.py rejects and queues for a human approver any draft review.py holds (Legal policy A, AWAI-3655); each send proves the bot's did:key and takes a fresh 15-minute repo:post Biscuit inside scripts/aozora_identity.py (AWAI-3809)\"},{\":capability\":\":reply_aozora\",\":decision\":\":blocked\",\":note\":\"no replies or direct messages: an individual question may be a medical or legal consultation\"},{\":capability\":\":publish_organization_position\",\":decision\":\":approval-required\",\":note\":\"an official position of the operating organization stays human-gated (memberorg :actuation/publish-position)\"},{\":capability\":\":post_other_networks\",\":decision\":\":blocked\"},{\":capability\":\":create_account\",\":decision\":\":blocked\",\":note\":\"the Aozora account (create-account, put-profile) is set up once by a human operator, not by the agent\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\",\":note\":\"the agent never reads or uses the did:key seed (macOS Keychain only); only the post_aozora send step does\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":modify_source\",\":decision\":\":blocked\"},{\":capability\":\":handle_personal_health_data\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":itonami\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_public_sources",
      "decision": ":autonomous",
      "note": "public government, legislature, regulator and peer-reviewed sources only"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":draft_post",
      "decision": ":autonomous",
      "note": ""
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":post_aozora",
      "decision": ":autonomous",
      "note": "only through scripts/aozora_post.py, which refuses any draft post_guard.py rejects and queues for a human approver any draft review.py holds (Legal policy A, AWAI-3655); each send proves the bot's did:key and takes a fresh 15-minute repo:post Biscuit inside scripts/aozora_identity.py (AWAI-3809)"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":reply_aozora",
      "decision": ":blocked",
      "note": "no replies or direct messages: an individual question may be a medical or legal consultation"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":publish_organization_position",
      "decision": ":approval-required",
      "note": "an official position of the operating organization stays human-gated (memberorg :actuation/publish-position)"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":post_other_networks",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":create_account",
      "decision": ":blocked",
      "note": "the Aozora account (create-account, put-profile) is set up once by a human operator, not by the agent"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": "the agent never reads or uses the did:key seed (macOS Keychain only); only the post_aozora send step does"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":modify_source",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/capabilities[10]",
      "capability": ":handle_personal_health_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":itonami",
      "weight": 1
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
          "ns": "yakuwari",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "iryo-taima-advocacy"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "capabilities"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "read_public_sources"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "public government, legislature, regulator and peer-reviewed sources only"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "draft_post"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "post_aozora"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "only through scripts/aozora_post.py, which refuses any draft post_guard.py rejects and queues for a human approver any draft review.py holds (Legal policy A, AWAI-3655); each send proves the bot's did:key and takes a fresh 15-minute repo:post Biscuit inside scripts/aozora_identity.py (AWAI-3809)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "reply_aozora"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "no replies or direct messages: an individual question may be a medical or legal consultation"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "publish_organization_position"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "approval-required"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "an official position of the operating organization stays human-gated (memberorg :actuation/publish-position)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "post_other_networks"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "create_account"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "the Aozora account (create-account, put-profile) is set up once by a human operator, not by the agent"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "use_signing_identity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "the agent never reads or uses the did:key seed (macOS Keychain only); only the post_aozora send step does"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "export_private_keys"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "modify_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "handle_personal_health_data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "yakuwari",
          "name": "runners"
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
                    "name": "runner"
                  },
                  {
                    "$edn": "kw",
                    "name": "itonami"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "weight"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
