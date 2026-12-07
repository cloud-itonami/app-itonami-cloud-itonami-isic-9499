// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-cloud-itonami-isic-9499 :: kotoba.app.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499",
  "relativePath": "kotoba.app.edn",
  "sourceSha256": "bfa4bbc7f13b5acd8bf8950f3817fe0115c4e733a40b24c3b3316efffd2e6f75",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:41:48.121Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "KotobaAppRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":archive",
    "keyKind": "keyword",
    "localName": "archive",
    "osdkProperty": "archive",
    "occurrences": 1
  },
  {
    "ednKey": ":at",
    "keyKind": "keyword",
    "localName": "at",
    "osdkProperty": "at",
    "occurrences": 1
  },
  {
    "ednKey": ":get-status",
    "keyKind": "keyword",
    "localName": "get-status",
    "osdkProperty": "getStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/bundle-cid",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "bundle-cid",
    "osdkProperty": "kotobaAppBundleCid",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/embed-url",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "embed-url",
    "osdkProperty": "kotobaAppEmbedUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/id",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "id",
    "osdkProperty": "kotobaAppId",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/kind",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "kind",
    "osdkProperty": "kotobaAppKind",
    "occurrences": 1
  },
  {
    "ednKey": ":published",
    "keyKind": "keyword",
    "localName": "published",
    "osdkProperty": "published",
    "occurrences": 1
  },
  {
    "ednKey": ":put-status",
    "keyKind": "keyword",
    "localName": "put-status",
    "osdkProperty": "putStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":size",
    "keyKind": "keyword",
    "localName": "size",
    "osdkProperty": "size",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "KotobaAppRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::kotoba.app.edn#root",
      "artifactId": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::kotoba.app.edn",
      "title": "cloud-itonami/app-itonami-cloud-itonami-isic-9499::kotoba.app.edn#root",
      "kotobaAppId": "cloud.itonami.isic-9499",
      "kotobaAppKind": "appview",
      "kotobaAppBundleCid": "bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4",
      "kotobaAppEmbedUrl": "ipfs://bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4",
      "published": "{\":archive\":\"https://kotobase.net/ipfs/bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4\",\":size\":76908,\":put-status\":201,\":get-status\":200,\":at\":\"2026-08-15T13:35:54.539Z\"}"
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
          "ns": "kotoba.app",
          "name": "id"
        },
        "cloud.itonami.isic-9499"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "kind"
        },
        "appview"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "bundle-cid"
        },
        "bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "embed-url"
        },
        "ipfs://bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4"
      ],
      [
        {
          "$edn": "kw",
          "name": "published"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "archive"
              },
              "https://kotobase.net/ipfs/bafkreif5qveulgulo3cplbfevolrotk3mtvbwdxw4n7yecp5mbmmzzuto4"
            ],
            [
              {
                "$edn": "kw",
                "name": "size"
              },
              76908
            ],
            [
              {
                "$edn": "kw",
                "name": "put-status"
              },
              201
            ],
            [
              {
                "$edn": "kw",
                "name": "get-status"
              },
              200
            ],
            [
              {
                "$edn": "kw",
                "name": "at"
              },
              "2026-08-15T13:35:54.539Z"
            ]
          ]
        }
      ]
    ]
  }
] as const;
