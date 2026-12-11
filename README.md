# 야우린 랜딩 페이지

정적 사이트(HTML/CSS/JS)입니다. GitHub Pages로 배포되며, `main`에 푸시하면 1~2분 뒤 반영됩니다.

- 사이트 파일: `index.html`, `style.css`, `script.js`, `config.js`, `promo.js`, `voice.js`, `images/`
- 상담 신청 → 구글 시트: `apps-script/Code.gs`

## 구글 시트 연결

1. 접수용 구글 시트를 회사 계정으로 만듭니다.
2. 시트에서 **확장 프로그램 → Apps Script**를 열고, `apps-script/Code.gs` 내용을 붙여 넣고 저장합니다.
3. **배포 → 새 배포 → 유형: 웹 앱**
   - 실행 계정: 나
   - 액세스 권한: 모든 사용자
4. 권한 승인 후 나오는 `https://script.google.com/macros/s/…/exec` URL을 복사합니다.
5. `config.js`의 `sheetEndpoint`에 붙여 넣고 `main`에 푸시합니다.

첫 접수 때 `상담신청` 탭이 헤더와 함께 자동으로 생깁니다.

`Code.gs`를 고친 뒤에는 **배포 → 배포 관리 → 수정 → 버전: 새 버전**으로 다시 배포해야 반영됩니다(URL은 그대로).

## 로컬 확인

```bash
npx serve .
```

## GTM(구글 태그 관리자)

`config.js`의 `gtmId`에 컨테이너 ID(`GTM-XXXXXXX`)를 넣고 `main`에 푸시하면 켜집니다. 비어 있으면 GTM을 불러오지 않습니다.

페이지가 보내는 dataLayer 이벤트(GTM에서 「맞춤 이벤트」 트리거로 사용):

| 이벤트 | 언제 | 변수 |
|---|---|---|
| `generate_lead` | 상담 신청이 시트에 저장된 순간 (전환 기준) | `form_id` = `apply` |
| `cta_click` | 「1:1 맞춤 제안받기」 링크 클릭 | `cta_location` = `header`, `mobile_header`, `entry_popup`, 지역 팝업 id(예: `gumiDialog`) |

성함·전화번호는 dataLayer에 넣지 않습니다(광고 플랫폼 정책상 개인정보 전송 금지).
