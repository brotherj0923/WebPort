# HJ's Work Space

박형준의 작업과 고민을 박물관/전시회 관람 경험처럼 보여주기 위한 인터랙티브 포트폴리오 프로토타입입니다.

첫 화면은 전시관 입구처럼 시작하고, 입장권을 통해 내부 갤러리로 들어간 뒤 `About HJ`, `Project Hall`, `Behind the Exhibit`, `Lab Notes`, `Exit` 순서로 관람하는 흐름을 목표로 합니다.

![Entrance preview](qa-captures/prototype-entrance.png)

## Concept

- **Entrance**: 닫힌 전시관 문에서 시작하고, hover/focus 시 문이 열리는 느낌과 함께 입장권이 등장합니다.
- **Admission Ticket**: 티켓 클릭 시 찢어지고 사라지는 연출 후 본문 전시 공간으로 진입합니다.
- **Visitor Route**: About HJ부터 왼쪽에 관람 저니맵이 표시되고, 현재 관람 위치를 따라갑니다.
- **Project Hall**: 프로젝트를 작품처럼 유리 케이스 안에 전시하고, 중앙 작품을 선택하면 상세 해설 패널과 체험 버튼이 열립니다.
- **Behind the Exhibit**: 프로젝트 뒤편의 선택, 고민, 버린 대안 등을 짧은 기사형 목록으로 보여줍니다.
- **Lab Notes**: 개발 중 남긴 메모, 실험, 트러블슈팅을 모아두는 공간입니다.
- **Exit**: 전시회 출구 이미지와 Contact Me 영역으로 마무리합니다.

## Preview

![Project Hall preview](qa-captures/prototype-project-detail.png)

![Exit preview](qa-captures/prototype-exit.png)

## Tech Stack

- React 19
- TypeScript
- Vite
- Motion
- GSAP
- CSS

## Getting Started

```bash
npm install
npm run dev
```

로컬 개발 서버는 기본적으로 아래 주소에서 실행됩니다.

```text
http://127.0.0.1:5173
```

프로덕션 빌드는 아래 명령으로 확인합니다.

```bash
npm run build
```

## Project Structure

```text
src/
  App.tsx                 # Main prototype flow and interactions
  main.tsx                # React entry
  styles.css              # Visual system, layout, and responsive baseline
  assets/images/          # Original and optimized image assets
scripts/
  capture-cdp.mjs         # Edge CDP based QA screenshot capture script
qa-captures/              # QA screenshots and comparison images
design-qa.md              # Design QA notes and pass status
```

## Current Status

- Desktop-first prototype is implemented.
- Entry flow, journey map, project detail panel, demo modal, and exit section are wired.
- Placeholder copy is intentionally left in the UI and marked with `TODO copy` comments in source code.
- Design QA passed for the current desktop prototype state.
- Mobile behavior is intentionally deferred.

## TODO

- Replace placeholder Korean copy with final portfolio text.
- Replace temporary contact links with real email, GitHub, Notion, resume, or other destinations.
- Decide final nickname or brand name if `HJ's Work Space` changes later.
- Tune final ticket tearing and door opening motion details.
- Decide final deployment target and add the deployed URL here.
- Regenerate or refine final no-watermark hall/exit image assets if needed.

## Notes

This project is still a design/prototype stage portfolio. The current goal is to validate the overall structure, mood, and interaction flow before filling in final text and production-level project demos.
