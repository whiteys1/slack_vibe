# Slack Clone — Claude Code 작업 지침

## 1. 프로젝트 개요
- 목표: Slack 핵심 기능(채널 기반 실시간 메시징) 로컬 재현
- 스택: Spring Boot 3.2.5 + React 18 + H2 + JWT + WebSocket(STOMP)
- 환경: 로컬 전용 (backend :8080, frontend :3000)

## 2. 공통 규칙 (Non-negotiable)
- 모든 주석, 에러 메시지, 사용자 노출 문구는 한국어로 작성한다.
- 하드코딩된 시크릿·URL 금지. 설정값은 application.yml·환경변수로 분리.
- 파일을 새로 만들기 전, 기존 파일에 추가 가능한지 먼저 검토한다.
- 한 프롬프트에서 5개 초과 파일을 수정하지 않는다 (컨텍스트 통제).
- 모든 기술 선택은 "왜 이 기술인가"에 답할 수 있어야 한다.

## 3. 백엔드 규칙 (Spring Boot)
- Java 17, Gradle, Lombok 사용.
- 패키지: config / controller / dto / entity / repository / security / service
- 계층 의존성: Controller → Service → Repository → Entity (역방향 금지)
- 의존성 주입은 반드시 생성자 주입(@RequiredArgsConstructor). @Autowired 필드 주입 금지.
- 모든 조회 메서드는 @Transactional(readOnly = true).
- JPA 연관관계 fetch = LAZY 기본. EAGER는 금지.
- Entity를 Controller 응답으로 직접 반환하지 않는다. 반드시 DTO 경유.
- 예외는 RuntimeException으로 throw, 메시지는 한국어.
- GlobalExceptionHandler에서 공통 응답 포맷으로 변환한다.

## 4. 프론트엔드 규칙 (React)
- 함수형 컴포넌트 + Hooks만 사용. 클래스 컴포넌트 금지.
- 디렉토리: pages / components / hooks / utils / styles
- 상태 관리: Context API만 사용. Redux/Zustand 도입 금지.
- HTTP는 utils/api.js의 Axios 인스턴스 경유 (fetch 직접 호출 금지).
- CSS는 컴포넌트별 일반 .css 파일 사용. Tailwind·CSS-in-JS 금지.
- 색상·폰트는 styles/global.css의 CSS 변수만 사용 (하드코딩 금지).
- 아이콘은 lucide-react 단일 패키지로 통일.

## 5. 디자인 토큰 (CSS Variables)
- --slack-aubergine: #4A154B (메인 브랜드)
- --slack-sidebar-bg: #3F0E40 (사이드바 배경)
- --slack-sidebar-active: #1164A3 (활성 채널 하이라이트)
- --slack-green: #2bac76 (온라인 상태)
- --slack-blue-btn: #007a5a (CTA 버튼)
- 폰트: Lato(영문) + Noto Sans KR(한글) 페어링

## 6. API 스펙 (변경 금지 — 확정 후 수정 시 명시적 합의 필요)
- POST /api/auth/signup           회원가입
- POST /api/auth/login            로그인 (JWT 발급)
- GET  /api/channels              내 채널 목록
- POST /api/channels              채널 생성
- GET  /api/channels/{id}         채널 상세
- POST /api/channels/{id}/join    채널 참여
-