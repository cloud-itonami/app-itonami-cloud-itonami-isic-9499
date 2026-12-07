// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-9499 :: blueprint.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499",
  "relativePath": "blueprint.edn",
  "sourceSha256": "6a4ef864326850e39a9f2783a0d21e3f046a92e47e7e47da3f876afd99169e18",
  "artifactKind": "blueprint",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:41:48.121Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "BlueprintRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":itonami.blueprint/domain",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "domain",
    "osdkProperty": "itonamiBlueprintDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/governor",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "governor",
    "osdkProperty": "itonamiBlueprintGovernor",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/id",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "id",
    "osdkProperty": "itonamiBlueprintId",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/isic-rev5",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "isic-rev5",
    "osdkProperty": "itonamiBlueprintIsicRev5",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/license",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "license",
    "osdkProperty": "itonamiBlueprintLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/maturity",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "maturity",
    "osdkProperty": "itonamiBlueprintMaturity",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/name",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "name",
    "osdkProperty": "itonamiBlueprintName",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/optional-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "optional-technologies",
    "osdkProperty": "itonamiBlueprintOptionalTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/required-technologies",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "required-technologies",
    "osdkProperty": "itonamiBlueprintRequiredTechnologies",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/robotics",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "robotics",
    "osdkProperty": "itonamiBlueprintRobotics",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/social-impact",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "social-impact",
    "osdkProperty": "itonamiBlueprintSocialImpact",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami.blueprint/status",
    "keyKind": "keyword",
    "namespace": "itonami.blueprint",
    "localName": "status",
    "osdkProperty": "itonamiBlueprintStatus",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "BlueprintRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::blueprint.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::blueprint.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::blueprint.edn#root",
      "itonamiBlueprintId": "cloud-itonami-isic-9499",
      "itonamiBlueprintName": "Activities of other membership organizations n.e.c.",
      "itonamiBlueprintIsicRev5": "9499",
      "itonamiBlueprintDomain": ":services/other-membership-orgs",
      "itonamiBlueprintLicense": "AGPL-3.0-or-later",
      "itonamiBlueprintSocialImpact": "[\":community-access\",\":data-sovereignty\",\":transparency\"]",
      "itonamiBlueprintGovernor": ":membership-governance-governor",
      "itonamiBlueprintRequiredTechnologies": "[\":robotics\",\":identity\",\":forms\",\":dmn\",\":bpmn\",\":audit-ledger\"]",
      "itonamiBlueprintOptionalTechnologies": "[]",
      "itonamiBlueprintStatus": ":public-oss",
      "itonamiBlueprintRobotics": true,
      "itonamiBlueprintMaturity": ":implemented"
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
          "ns": "itonami.blueprint",
          "name": "id"
        },
        "cloud-itonami-isic-9499"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "name"
        },
        "Activities of other membership organizations n.e.c."
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "isic-rev5"
        },
        "9499"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "domain"
        },
        {
          "$edn": "kw",
          "ns": "services",
          "name": "other-membership-orgs"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "license"
        },
        "AGPL-3.0-or-later"
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "social-impact"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "community-access"
            },
            {
              "$edn": "kw",
              "name": "data-sovereignty"
            },
            {
              "$edn": "kw",
              "name": "transparency"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "governor"
        },
        {
          "$edn": "kw",
          "name": "membership-governance-governor"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "required-technologies"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "robotics"
            },
            {
              "$edn": "kw",
              "name": "identity"
            },
            {
              "$edn": "kw",
              "name": "forms"
            },
            {
              "$edn": "kw",
              "name": "dmn"
            },
            {
              "$edn": "kw",
              "name": "bpmn"
            },
            {
              "$edn": "kw",
              "name": "audit-ledger"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "optional-technologies"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "public-oss"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "robotics"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami.blueprint",
          "name": "maturity"
        },
        {
          "$edn": "kw",
          "name": "implemented"
        }
      ]
    ]
  }
] as const;
