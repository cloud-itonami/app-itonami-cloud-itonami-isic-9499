// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-9499 :: hermes/profiles/iryo-taima-advocacy/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499",
  "relativePath": "hermes/profiles/iryo-taima-advocacy/itonami.edn",
  "sourceSha256": "1c822617a006bf8821f98086a5e68b9b89ca941304dbb3a2741c0e2886e058ee",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:41:48.121Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "IryoTaimaAdvocacyItonamiRecord",
  "IryoTaimaAdvocacyItonamiCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent/kind",
    "keyKind": "keyword",
    "namespace": "agent",
    "localName": "kind",
    "osdkProperty": "agentKind",
    "occurrences": 1
  },
  {
    "ednKey": ":authorities",
    "keyKind": "keyword",
    "localName": "authorities",
    "osdkProperty": "authorities",
    "occurrences": 1
  },
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":bundle",
    "keyKind": "keyword",
    "localName": "bundle",
    "osdkProperty": "bundle",
    "occurrences": 1
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 11
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 1
  },
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 11
  },
  {
    "ednKey": ":default-decision",
    "keyKind": "keyword",
    "localName": "default-decision",
    "osdkProperty": "defaultDecision",
    "occurrences": 1
  },
  {
    "ednKey": ":deny-hosts",
    "keyKind": "keyword",
    "localName": "deny-hosts",
    "osdkProperty": "denyHosts",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":ids",
    "keyKind": "keyword",
    "localName": "ids",
    "osdkProperty": "ids",
    "occurrences": 1
  },
  {
    "ednKey": ":inference",
    "keyKind": "keyword",
    "localName": "inference",
    "osdkProperty": "inference",
    "occurrences": 1
  },
  {
    "ednKey": ":inference-rail",
    "keyKind": "keyword",
    "localName": "inference-rail",
    "osdkProperty": "inferenceRail",
    "occurrences": 1
  },
  {
    "ednKey": ":invocation",
    "keyKind": "keyword",
    "localName": "invocation",
    "osdkProperty": "invocation",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
    "occurrences": 1
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/world",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "world",
    "osdkProperty": "orgWorld",
    "occurrences": 1
  },
  {
    "ednKey": ":placement",
    "keyKind": "keyword",
    "localName": "placement",
    "osdkProperty": "placement",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/description",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "description",
    "osdkProperty": "profileDescription",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/hermes-compatible",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "hermes-compatible",
    "osdkProperty": "profileHermesCompatible",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":rails",
    "keyKind": "keyword",
    "localName": "rails",
    "osdkProperty": "rails",
    "occurrences": 1
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":results",
    "keyKind": "keyword",
    "localName": "results",
    "osdkProperty": "results",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  },
  {
    "ednKey": ":secrets",
    "keyKind": "keyword",
    "localName": "secrets",
    "osdkProperty": "secrets",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#root",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "profileId": "iryo-taima-advocacy",
      "profileDescription": "Medical-cannabis advocacy bot: watches public law, council and public-comment sources and posts sourced summaries on aozora.app",
      "profileHermesCompatible": true,
      "agentKind": ":worker",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "placement": "{\":mode\":\":local\",\":order\":[\":local\"],\":inference-rail\":\":murakumo\"}",
      "inference": "{\":rails\":[\":murakumo\"],\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"]}",
      "state": "{\":workspace\":\":host-local\",\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\"}",
      "bundle": "{\":cid\":\"bafkreih7jzgduxozjsi2wtxcmj45jtub5brcclfjtva5x2i25gfhl3iwxe\",\":files\":25}",
      "ids": "{\":repo\":\"cloud-itonami/app-itonami-cloud-itonami-isic-9499\"}",
      "authority": "{\":default-decision\":\":blocked\",\":source\":\":yakuwari\",\":ref\":\"yakuwari.edn\"}",
      "capabilities": "[{\":capability\":\":read_public_sources\",\":decision\":\":autonomous\"},{\":capability\":\":draft_post\",\":decision\":\":autonomous\"},{\":capability\":\":post_aozora\",\":decision\":\":autonomous\"},{\":capability\":\":reply_aozora\",\":decision\":\":blocked\"},{\":capability\":\":publish_organization_position\",\":decision\":\":approval-required\"},{\":capability\":\":post_other_networks\",\":decision\":\":blocked\"},{\":capability\":\":create_account\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":modify_source\",\":decision\":\":blocked\"},{\":capability\":\":handle_personal_health_data\",\":decision\":\":blocked\"}]",
      "orgWorld": ":host",
      "invocation": ":resident",
      "cron": true
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[0]",
      "capability": ":read_public_sources",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[1]",
      "capability": ":draft_post",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[2]",
      "capability": ":post_aozora",
      "decision": ":autonomous"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[3]",
      "capability": ":reply_aozora",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[4]",
      "capability": ":publish_organization_position",
      "decision": ":approval-required"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[5]",
      "capability": ":post_other_networks",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[6]",
      "capability": ":create_account",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[7]",
      "capability": ":use_signing_identity",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[8]",
      "capability": ":export_private_keys",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[9]",
      "capability": ":modify_source",
      "decision": ":blocked"
    }
  },
  {
    "objectApiName": "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::hermes/profiles/iryo-taima-advocacy/itonami.edn#:capabilities[10]",
      "capability": ":handle_personal_health_data",
      "decision": ":blocked"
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
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "iryo-taima-advocacy"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "Medical-cannabis advocacy bot: watches public law, council and public-comment sources and posts sourced summaries on aozora.app"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "hermes-compatible"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "agent",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "worker"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "local"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "inference"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "rails"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "murakumo"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "authorities"
              },
              {
                "$edn": "vec",
                "items": [
                  "api.murakumo.cloud"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "deny-hosts"
              },
              {
                "$edn": "vec",
                "items": [
                  "openrouter.ai"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "state"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "results"
              },
              {
                "$edn": "kw",
                "name": "cid-receipts"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "secrets"
              },
              {
                "$edn": "kw",
                "name": "never-leave-host"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "bundle"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "cid"
              },
              "bafkreih7jzgduxozjsi2wtxcmj45jtub5brcclfjtva5x2i25gfhl3iwxe"
            ],
            [
              {
                "$edn": "kw",
                "name": "files"
              },
              25
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "ids"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "cloud-itonami/app-itonami-cloud-itonami-isic-9499"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "default-decision"
              },
              {
                "$edn": "kw",
                "name": "blocked"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              {
                "$edn": "kw",
                "name": "yakuwari"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "yakuwari.edn"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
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
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "host"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "resident"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        true
      ]
    ]
  }
] as const;
