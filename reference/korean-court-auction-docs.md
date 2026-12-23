# 법원 경매 문서 조회 (Korean court auction documents)

**법원 경매 물건의 문서를 조회하는 API.**

**Retrieve documents for Korean court auction listings.**

이 문서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) 사용자를 위한 상품별 사용법입니다. MCP 도구 이름, 입력값(한·영), 응답 샘플, 응답 필드, 오류를 한곳에 정리했습니다. / Per-product usage for [`apick-mcp`](https://www.npmjs.com/package/apick-mcp): the MCP tool name, inputs (Korean and English), a sample response, response fields and errors.

> 샘플 응답은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Sample responses are fictional examples from the developer guide with personal data and keys masked. Real values depend on the target and your account.

## MCP 도구 / MCP tools

| 기능 Function | 도구 Tool | 설명 Description |
| --- | --- | --- |
| 법원 경매 문서 조회 | `court_auction_docs` | Get Korean court auction documents: the sale item specification (page images, image PDF and structured JSON) and the site survey report (structured JSON). 법원 경매 물건의 매각물건명세서(쪽 이미지·이미지 PDF·판독 JSON)와 현황조사서(정형 JSON)를 받습니다. d |

연결: `https://apick.app/mcp/all` (전체) 또는 분야별 서버 / Connect to `https://apick.app/mcp/all`, or a domain server.

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### 법원 경매 문서 조회 / Court auction document lookup

- **하는 일 / Purpose**: 법원 경매 문서 조회 / Court auction document lookup. REST `POST /rest/court_auction_docs`, 120P / 120 P.
- **필수 입력 / Required input**: `court`, `case_no`, `item_no`, `job_id`.

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `court` | string | 필수 / Required | 법원 이름 또는 법원 코드(`B` + 숫자, 예 `B000210`)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`). 목록 검색 응답의 `courtCode`를 그대로 보내는 것이 가장 정확합니다. | Court name or court code (`B` + digits, e.g., `B000210`). A leading part of the name is enough (`서울중앙`). Sending the `courtCode` from the list search response as-is is the most accurate. |
| `case_no` | string | 필수 / Required | 사건번호입니다. 예: `2025타경12345` | Case number. Example: `2025타경12345` |
| `item_no` | integer | 필수 / Required | 물건 번호입니다(1 이상). 예: `1` | Item number (1 or more). Example: `1` |
| `doc_type` | string | 선택 / Optional | 받을 문서 종류입니다. `specification` · `status_report` · `appraisal` · `all` 중 하나이며 생략하면 `all`입니다. `distribution`·`residence_register`는 제공하지 않아 거절됩니다. 아래 문서 종류 표를 보세요. | Document type to receive: one of `specification`, `status_report`, `appraisal` or `all`. Defaults to `all`. `distribution` and `residence_register` are not provided and are rejected. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 접수·과금하지 않도록 막는 키(최대 64자)입니다. 응답을 못 받아 다시 보낼 때 같은 값을 쓰면 기존 작업을 돌려줍니다. 같은 키로 다른 요청을 보내면 거절됩니다. | Key that prevents the same request from being submitted and charged twice (up to 64 characters). Using the same value when resending after a lost response returns the existing job. Sending a different request with the same key is rejected. |
| `job_id` | string | 필수 / Required | 자료 요청 응답의 작업 번호입니다. 요청한 계정으로만 조회됩니다. | Job number from the file request response. Only the requesting account can query it. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "job_id": "8f3a1c0d5e7b4a29b6d1c2e3f4a5b6c7",
    "source": "(기관명)",
    "status": "ready",
    "success": 1,
    "doc_count": 2,
    "docs": [
      {
        "seq": 1,
        "mime": "application/pdf",
        "bytes": 482113,
        "sha256": "0b1e…(64자)",
        "url": "/<MASKED>?seq=1&kind=pdf",
        "doc_type": "specification",
        "name": "매각물건명세서"
      },
      {
        "seq": 4,
        "mime": "application/json",
        "bytes": 5210,
        "sha256": "7c9d…(64자)",
        "url": "/<MASKED>?seq=4&kind=text",
        "doc_type": "status_report",
        "name": "현황조사서"
      }
    ],
    "image_count": 1,
    "images": [
      {
        "seq": 3,
        "mime": "image/png",
        "bytes": 351002,
        "sha256": "a41f…(64자)",
        "url": "/<MASKED>?seq=3&kind=image",
        "page": 1,
        "doc_seq": 1,
        "doc_type": "specification"
      }
    ],
    "ocr_status": "completed",
    "json": {
      "schema_version": 1,
      "ocr_status": "completed",
      "page_count": 1,
      "documents": [
        {
          "doc_seq": 1,
          "doc_type": "specification",
          "ocr_status": "ok",
          "pages": [
            {
              "page": 1,
              "source": "ocr",
              "lines": [
                {
                  "text": "매각물건명세서",
                  "confidence": 0.98
                }
              ]
            }
          ],
          "fields": {
            "case_no": {
              "value": "2025타경12345",
              "confidence": 0.97
            },
            "min_sale_price": {
              "value": 307230000,
              "confidence": 0.95
            },
            "dividend_demand": {
              "value": null,
              "confidence": null
            }
          }
        }
      ]
    },
    "json_url": "/<MASKED>?seq=1&kind=json",
    "charged_point": 120,
    "expires_at": "2026-12-12T05:10:00.000Z",
    "cached": false,
    "created": true,
    "doc_type": "all",
    "publish_from": "2026-12-08",
    "publish_until": "2026-12-22"
  },
  "api": {
    "success": true,
    "cost": 120,
    "ms": 840,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.job_id` | string | 작업 번호입니다. 상태 조회와 파일 내려받기에 씁니다. | Job number. Used for status lookup and file download. |
| `data.status` | string | 자료가 함께 오면 ready입니다. | ready when the files are included. |
| `data.doc_type` | string | 요청한 문서 종류입니다. | Requested document type. |
| `data.publish_from · publish_until` | string | 이 문서 종류의 공개 구간입니다(YYYY-MM-DD). 구간이 정해진 종류에만 옵니다. | Disclosure period for this document type (YYYY-MM-DD). Present only for types with a defined period. |
| `data.docs[]` | array | 문서 파일 목록입니다. 매각물건명세서는 이미지로 만든 PDF 한 개(application/pdf), 현황조사서는 JSON 파일(application/json)입니다. 준비 완료일 때만 옵니다. | List of document files. The sale specification is a single PDF made from images (application/pdf); the status report is a JSON file (application/json). Present only when ready. |
| `data.docs[].doc_type` | string | 문서 종류입니다(specification·status_report, 구분할 수 없으면 other). | Document type (specification·status_report, other if it cannot be determined). |
| `data.skipped_doc_types[]` | array | 요청한 종류 중 이번에 받지 못한 종류입니다. doc_type·reason(not_published 아직 공개 전 · unsupported 제공하지 않음)이 있고, 공개 전이면 publish_from·publish_until도 옵니다. 받지 못한... | Requested types that were not received this time. Includes doc_type and reason (not_published: not yet disclosed · unsupported: not provided), and for not-yet-disclosed types also publish_from and publish_until. Types not received ... |
| `data.docs[].name` | string | 문서 이름입니다. | Document name. |
| `data.docs[].mime · bytes · sha256` | string | 파일 형식·크기(바이트)·무결성 확인용 해시입니다. | File format, size (bytes), and hash for integrity verification. |
| `data.docs[].seq · url` | string | 파일 번호와 받는 주소입니다. 주소는 https://apick.app 뒤에 붙이고 같은 인증 헤더로 GET 합니다. | File number and download path. Append the path to https://apick.app and send a GET with the same authentication header. |
| `data.images[]` | array | 페이지별 이미지 목록입니다. doc_seq(어느 문서의 페이지인지)·page(쪽 번호)·mime·bytes·sha256·url이 있습니다. | List of per-page images. Contains doc_seq (which document the page belongs to), page (page number), mime, bytes, sha256, and url. |
| `data.doc_count · image_count` | integer | 문서 수와 페이지 이미지 수입니다. | Number of documents and number of page images. |
| `data.ocr_status` | string | 정형 JSON 상태입니다. pending(판독 중) · completed · failed · skipped(판독할 이미지 없음) | Structured JSON status. pending (being read) · completed · failed · skipped (no image to read) |
| `data.json` | object | 문서 이미지를 판독해 만든 정형 JSON 입니다. ocr_status가 completed일 때만 오며 schema_version·page_count·documents[]가 담깁니다. 원본 문서를 가공한 선택 자료이므로 판독 오류가 있을 수 있어 ... | Structured JSON created by reading the document images. Present only when ocr_status is completed; contains schema_version, page_count, and documents[]. It is optional data derived from the original documents and may contain recognition errors, so ... |
| `data.json.documents[]` | array | 문서별 판독 결과입니다. doc_seq(해당 PDF 의 seq, 없으면 null)·doc_type·ocr_status(ok 전체 쪽 판독 · partial 일부 쪽만 판독 · text_layer 문서에 담긴 글자 정보로 대체 · failed · ... | Per-document recognition result. doc_seq (seq of the corresponding PDF, null if none)·doc_type·ocr_status (ok: all pages read · partial: only some pages read · text_layer: substituted with the text information contained in the document · failed · ... |
| `data.json_url` | string | 정형 JSON 파일을 따로 내려받는 주소입니다. | URL to download the structured JSON file separately. |
| `data.charged_point` | integer | 이 작업으로 확정 차감된 포인트입니다. | Points finalized and charged for this job. |
| `data.expires_at` | string | 파일을 받을 수 있는 마지막 시각입니다(준비 후 48시간). | Last time the files can be downloaded (48 hours after preparation). |
| `data.cached` | boolean | 이미 준비돼 있던 문서 묶음을 바로 받았으면 true입니다(요금은 같습니다). | true if an already prepared document bundle was received immediately (the fee is the same). |
| `api.cost` | integer | 이번 응답에서 차감된 포인트입니다. 자료를 받으면 120, 상태 조회는 0입니다. | Points charged for this response: 120 when files are returned, 0 for a status check. |
| `본문` | string | PDF·이미지(PNG)·JSON 파일 바이너리입니다. 요청한 kind(pdf·image·text·json)와 seq는 응답의 url에 이미 들어 있습니다. | Binary of the PDF, image (PNG), or JSON file. The requested kind (pdf·image·text·json) and seq are already included in the response url. |
| `헤더` | string | Content-Type, Content-Disposition, X-Apick-Job(작업 번호), X-Apick-Expires-At(받을 수 있는 마지막 시각) | Content-Type, Content-Disposition, X-Apick-Job (job number) and X-Apick-Expires-At (last time the file can be downloaded) |
| `오류` | string | JSON 오류 본문으로 옵니다. 보관 기간이 지났으면 410(COURT_AUCTION_FILE_EXPIRED)입니다. | Returned as a JSON error body. 410 (COURT_AUCTION_FILE_EXPIRED) once the retention period has passed. |


