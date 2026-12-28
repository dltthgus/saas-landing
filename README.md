# FlowDesk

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

GitHub의 저장소 주소는 코드를 보는 곳입니다. 웹에서 페이지를 공개하려면
`npm run build`로 생성한 `dist` 폴더를 정적 호스팅 서비스에 배포하세요.
배포 전에 `npm run preview`로 빌드한 페이지를 확인할 수 있습니다.

## 확인할 수 있는 기능

- 월간·연간 요금 전환과 자주 묻는 질문 펼치기
- 스크롤에 따라 나타나는 소개, 요금제, FAQ와 무료 체험 안내

회원가입, 데모, 문의 버튼과 하단 링크는 아직 실제 서비스와 연결되지 않았습니다.
