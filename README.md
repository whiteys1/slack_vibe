# Slack Clone

React + Spring Boot 기반 Slack 클론 프로젝트입니다.

## 기술 스택

### Backend
- **Java 17** + **Spring Boot 3.2.5**
- Spring Security + JWT 인증
- Spring Data JPA + H2 (인메모리 DB)
- Spring WebSocket (STOMP)
- Lombok
- Gradle

### Frontend
- **React 18** + React Router v6
- Axios (HTTP 클라이언트)
- @stomp/stompjs + sockjs-client (WebSocket)
- date-fns (날짜 포맷)
- lucide-react (아이콘)

## 실행 방법

### 사전 요구사항
- **Java 17** 이상
- **Node.js 18** 이상 + npm

### 1. Backend 실행

```bash
cd backend
./gradlew bootRun
```

Windows:
```bash
cd backend
gradlew.bat bootRun
```

서버가 `http://localhost:8080`에서 실행됩니다.

> H2 콘솔: http://localhost:8080/h2-console  
> JDBC URL: `jdbc:h2:mem:slackdb` / Username: `sa` / Password: (빈칸)

### 2. Frontend 실행

```bash
cd frontend
npm install
npm start
```

`http://localhost:3000`에서 React 앱이 실행됩니다.

## 데모 계정

| 이메일 | 비밀번호 | 이름 |
|--------|----------|------|
| user1@slack.com | password | 김영섭 |
| user2@slack.com | password | 이민수 |
| admin@slack.com | password | Slackbot |

## 구현 기능

- [x] JWT 기반 회원가입/로그인
- [x] 채널 목록 조회 및 생성
- [x] 채널별 실시간 메시지 송수신
- [x] 메시지 수정/삭제
- [x] WebSocket을 통한 실시간 알림
- [x] Slack과 동일한 UI/UX (사이드바, 채팅 영역, 메시지 입력 툴바)
- [x] 반응형 날짜 구분선 및 메시지 그룹핑
- [x] 초기 데이터 자동 생성 (채널 4개, 사용자 3명)

## 프로젝트 구조

```
slack-clone/
├── backend/
│   ├── build.gradle
│   ├── settings.gradle
│   └── src/main/java/com/slack/clone/
│       ├── SlackCloneApplication.java
│       ├── config/
│       │   ├── SecurityConfig.java
│       │   ├── WebSocketConfig.java
│       │   ├── DataInitializer.java
│       │   └── GlobalExceptionHandler.java
│       ├── controller/
│       │   ├── AuthController.java
│       │   ├── ChannelController.java
│       │   └── MessageController.java
│       ├── dto/
│       │   ├── AuthDto.java
│       │   ├── ChannelDto.java
│       │   └── MessageDto.java
│       ├── entity/
│       │   ├── User.java
│       │   ├── Channel.java
│       │   └── Message.java
│       ├── repository/
│       │   ├── UserRepository.java
│       │   ├── ChannelRepository.java
│       │   └── MessageRepository.java
│       ├── security/
│       │   ├── JwtUtil.java
│       │   └── JwtAuthFilter.java
│       └── service/
│           ├── AuthService.java
│           ├── ChannelService.java
│           └── MessageService.java
├── frontend/
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── index.js
│       ├── App.js
│       ├── components/
│       │   ├── Sidebar.js / Sidebar.css
│       │   └── ChatArea.js / ChatArea.css
│       ├── hooks/useAuth.js
│       ├── pages/
│       │   ├── Login.js / Signup.js / Auth.css
│       │   └── Workspace.js / Workspace.css
│       ├── styles/global.css
│       └── utils/api.js
└── README.md
```

## API 엔드포인트

| Method | Endpoint | 설명 | 인증 |
|--------|----------|------|------|
| POST | /api/auth/signup | 회원가입 | X |
| POST | /api/auth/login | 로그인 | X |
| GET | /api/channels | 내 채널 목록 | O |
| POST | /api/channels | 채널 생성 | O |
| GET | /api/channels/{id} | 채널 상세 | O |
| POST | /api/channels/{id}/join | 채널 참여 | O |
| GET | /api/channels/{id}/messages | 메시지 조회 | O |
| POST | /api/messages | 메시지 전송 | O |
| PUT | /api/messages/{id} | 메시지 수정 | O |
| DELETE | /api/messages/{id} | 메시지 삭제 | O |

## WebSocket

- **엔드포인트**: `ws://localhost:8080/ws` (SockJS)
- **구독**: `/topic/channel/{channelId}` — 해당 채널의 새 메시지 수신
