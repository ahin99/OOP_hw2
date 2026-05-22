# Character OOP Visualizer

Next.js, React, Tailwind CSS로 만든 객체지향 클래스 상속/다형성 시각화 웹앱입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

## 빌드

```bash
npm run build
npm run start
```

## 주요 기능

- `Character`와 네 기숙사 클래스의 상속 구조 표시
- 클래스별 캐릭터 생성
- 기숙사별 기본 레벨과 공격력 적용
- `attack()` 실행과 특수 아이템에 따른 오버라이딩 동작 표시
- 오른쪽 코드 패널에서 실행된 클래스, 메서드, 코드 조각, 실행 결과 확인

## 배포

Vercel에 이 폴더를 프로젝트 루트로 지정해 배포하면 됩니다.
