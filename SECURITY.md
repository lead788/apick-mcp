# Security Policy / 보안 정책

## Scope / 범위

This repository contains only open-source client code: stdio-to-HTTP bridges, Agent Skills and plugin metadata.
It does not contain server code, credentials or customer data. API keys are issued per user at https://apick.app and are read only from the `APICK_API_KEY` environment variable; they are never written to disk, logs or error messages by the bridges.

이 저장소에는 공개 클라이언트 코드(stdio↔HTTP 브릿지, 에이전트 스킬, 플러그인 정보)만 있습니다. 서버 코드·인증정보·고객 데이터는 없습니다. API 키는 https://apick.app 에서 사용자별로 발급받고, 브릿지는 환경변수 `APICK_API_KEY` 에서만 읽으며 파일·로그·오류 메시지에 남기지 않습니다.

## Reporting a vulnerability / 취약점 제보

Please do not open a public issue for a security problem. Report it through the inquiry board at https://apick.app (product inquiry page) or use GitHub's private vulnerability reporting on this repository (Security tab → Report a vulnerability).
We aim to acknowledge reports within 3 business days.

보안 문제는 공개 이슈로 올리지 말아 주세요. https://apick.app 문의게시판(상품 문의)으로 알리거나, 이 저장소의 GitHub 비공개 취약점 제보(Security 탭 → Report a vulnerability)를 이용해 주세요. 영업일 기준 3일 안에 접수 확인을 드립니다.

## Supported versions / 지원 버전

Only the latest published version of each package receives fixes.
각 패키지의 최신 게시 버전만 수정을 받습니다.
