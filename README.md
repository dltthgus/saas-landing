# FlowDesk

**[랜딩 페이지 열기](https://dltthgus.github.io/saas-landing/)**

React와 TypeScript로 만든 SaaS 랜딩 페이지입니다.

## 내 컴퓨터에서 실행하기

[Node.js LTS](https://nodejs.org/ko/download)를 설치하고, 저장소를 내려받아
`package.json`이 있는 폴더에서 터미널을 열어 아래 명령을 차례로 실행하세요.

```sh
npm ci
npm run dev
```

브라우저가 열리면 [http://localhost:3000](http://localhost:3000)에서 확인하세요.
포트가 이미 사용 중이면 터미널의 `Local` 주소로 접속하세요.
서버는 터미널에서 Ctrl+C로 종료할 수 있습니다.

## GitHub Pages 배포

GitHub Pages가 `main` 브랜치의 루트 폴더를 게시합니다.
페이지를 수정할 때는 `src/` 안의 원본을 편집하세요.
`npm run build:pages`를 실행한 뒤 루트의 `index.html`과 `site-assets/`도
소스와 함께 커밋하면 `main`에 반영될 때 배포됩니다.

일반 빌드는 `npm run build`로 `dist/`에 만들고 `npm run preview`로 확인할 수 있습니다.

## 확인할 수 있는 기능

- 월간·연간 요금 전환과 자주 묻는 질문 펼치기
- 스크롤에 따라 나타나는 소개, 요금제, FAQ와 무료 체험 안내

회원가입, 데모, 문의 버튼과 하단 링크는 아직 실제 서비스와 연결되지 않았습니다.
