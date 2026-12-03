# J-Work(제이워크) 명함 프로젝트

철거 전문 + 토탈인테리어 + 종합설비 업체 J-Work의 종이 명함과 링크형 모바일 명함.
Claude 디자인 캔버스에서 확정한 시안을 일반 HTML로 옮겨 온 상태다.

## 확정된 디자인
- 종이 명함: 앞면 = B-2안(흰 바탕 + 하단 남색 띠), 뒷면 = B안(왼쪽 이름·연락처, 오른쪽 공사 항목 칸)
- 모바일 명함: 위 조합을 세로 페이지로 확장한 링크형 명함
- 규격: 종이 명함 90×50mm (CSS 340×189px @96dpi)

## 파일
- `print/front.html`: 명함 앞면 (공용)
- `print/back-ceo.html`, `print/back-manager.html`: 명함 뒷면 (대표, 실장)
- `mobile/ceo.html`, `mobile/manager.html`: 모바일 명함 (대표, 실장). 사람별 공유 링크
- `images/card-*.png`: 명함 단독 이미지 (따로 보내기·저장용, 1360×756)
- `images/og-*.png`: 링크 미리보기(og:image)용 뒷면 이미지 (1200×630)
- `scripts/capture-images.mjs`: `npm run images`로 print/*.html을 위 PNG로 다시 만든다 (명함 수정 후 반드시 실행)
- `test/og.test.mjs`: `npm test`. og 태그·이미지 크기·전화번호 확인

## 배포 (GitHub Pages)
- 저장소 `devfuner/jwork-card`. `jwork-card/` 폴더만 `gh-pages` 브랜치로 올려 사이트 루트로 쓴다
- 배포: 저장소 루트(J-Work)에서 커밋 후 `git push origin main && git subtree push --prefix jwork-card origin gh-pages`
- 대표: https://devfuner.github.io/jwork-card/mobile/ceo.html
- 실장: https://devfuner.github.io/jwork-card/mobile/manager.html
- 도메인을 바꾸면 mobile/*.html의 og:url·og:image와 테스트의 BASE를 함께 고칠 것
- 카톡 미리보기는 캐시된다. 이미지를 바꾼 뒤 카카오 공유 디버거(developers.kakao.com/tool/debugger/sharing)에서 캐시 초기화

## 디자인 토큰
- 남색(메인): `#14284B`
- 포인트(노랑): `#FFB020` (후보: `#FF6A3D`, `#4FC3F7`)
- 연한 배경: `#EEF2F8`, 페이지 배경: `#F4F6FA`
- 보조 글자: `#5B6B85`, 본문: `#1F2A3D`, 구분선: `#E3E8F0`
- 폰트: Noto Sans KR (400/500/700/900, Google Fonts)

## 내용
- 상호: J-Work / 제이워크
- 슬로건: 철거 전문 · 토탈인테리어 (종합설비)
- 사람: 대표 박지훈, 실장 김호균
- 공사 항목: 철거 전문(인테리어 철거·부분 철거), 토탈인테리어(주거·상가·사무실), 원상복구(상가·주거 퇴거 시), 설비·누수(배관·하수·누수 탐지), 방수(욕실·옥상·베란다), 폐기물 처리(철거 폐기물 수거·반출)

## 아직 비어 있는 값 (확인 후 채울 것)
- 휴대폰 번호: 채움 (박지훈 010-6333-1903, 김호균 010-4690-8411)
- 이메일: 채움 (박지훈 jihoon.jwork@gmail.com, 김호균 hokyun.jwork@gmail.com)
- 사업장 주소, 사업자등록번호
- 카카오톡 채널 URL, 네이버 지도(길찾기) URL, 블로그 URL (지금은 `href="#"`)
- 시공 사례 현장 사진 4장 (지금은 회색 자리표시)

## 다음 작업 후보
1. 대표/실장 페이지가 거의 같으므로 사람 정보만 데이터(JSON)로 분리하고 한 템플릿에서 생성
2. "연락처저장" 버튼: vCard(.vcf) 파일 생성 후 다운로드로 연결
3. 모바일 명함을 정적 호스팅(예: GitHub Pages, Vercel)에 올려 공유 링크 만들기
4. 카톡 공유용 Open Graph 태그(og:title, og:description, og:image) 추가
5. 종이 명함 인쇄용 PDF 출력 (재단 여백 포함 규격은 인쇄소 확인)

## 작업 규칙
- 스크립트/빌드가 필요하면 JavaScript(Node)로, 테스트는 Vitest
- 디자인 수치와 색은 위 토큰을 유지
