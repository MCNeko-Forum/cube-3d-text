# Cube 3D Text

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | **한국어** | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

[텍스처 기여 방법](../CONTRIBUTING.md)

**Minecraft** 스타일의 3D 텍스트를 온라인에서 만들 수 있는 도구로, **React** + **Three.js**로 작성되었습니다.
다양한 기능을 지원하여 각종 3D 텍스트 효과를 빠르게 생성할 수 있습니다.

**온라인 데모: [Cube 3D Text](https://3dtext.easecation.net/)**

![Cube 3D Text](../preview.png)

## 기능

- **다양한 폰트 지원**: 중국어 폰트(모든 언어)를 포함하여 현지화된 제목이나 로고를 만들기 편리합니다(폰트 라이선스에 유의하세요)
- **자유로운 텍스트 조정**: 텍스트의 상하 위치, 크기, 간격, 회전을 실시간으로 조정
- **역법선 기반 외곽선 효과**: 팽창과 모델링 알고리즘을 통해 외곽선 효과를 구현하며 Minecraft 게임에서도 실제로 렌더링하여 사용할 수 있습니다
- **실시간 미리보기 및 시점 드래그**: 마우스로 3D 씬을 드래그하고 확대/축소하며 결과를 실시간으로 확인
- **원클릭 스크린샷 내보내기**: "스크린샷" 버튼만 누르면 투명 배경 또는 다른 배경의 PNG 이미지를 자동 생성
- **다양한 머티리얼 색상 프리셋**: 여러 색상, 그라디언트, 텍스처 머티리얼을 내장하여 한 번에 전환
- **텍스처 매핑 지원**: 텍스트 표면에 사용자 지정 텍스처를 적용 가능
- **면 단위 사용자 지정**: 텍스트의 각 면에 단색, 그라디언트 또는 텍스처를 개별 설정하여 유연성 향상

## 개발 계획

- [x] 텍스트 줄의 유연한 추가 및 삭제 지원
- [x] 머티리얼 템플릿 로컬 생성 및 저장
- [x] 표준 3D 모델 파일로 내보내기
- [ ] Minecraft 베드락 에디션 mesh 형식으로 내보내기
- [x] 앞면 외곽선(내부 그림자) 효과 활성화

## 프로젝트 구조

- **네이티브 정적 셸**: `index.html` + `static/js`의 네이티브 ES 모듈, 런타임 빌드 불필요
- **Three.js 렌더링**: 3D 모델, 머티리얼, 조명, 그림자, 카메라 등 렌더링 로직 담당
- **MDUI**: 대화 상자, 버튼, 입력 필드, 스낵바를 제공하는 로컬 전역 스크립트
- **CSS/스타일**: `static/css`의 일반 CSS
- **Scripts**:
  - `dev`: 로컬 HTTPS 서버 시작(`node server.js`)
  - `build`: 하위 디렉터리 배포를 위해 프로젝트를 `deploy/tools/3dtext/`로 복사
  - `lint`: ESLint로 코드 스타일 검사
  - `test` / `test:e2e`: 단위 테스트 및 Playwright 테스트 실행

## 빠른 시작

### 1. 저장소 클론 및 의존성 설치(yarn 사용)

```bash
git clone https://github.com/EaseCation/cube-3d-text.git
cd cube-3d-text
yarn
```

### 2. 로컬 서버 시작

```bash
yarn dev
```

HTTPS 서버가 9668 포트에서 시작됩니다(HTTP 9667은 HTTPS로 리디렉션).
브라우저에서 https://localhost:9668을 열면 됩니다. Vite 개발 서버나 번들러는 사용하지 않습니다.

### 3. 배포

```bash
yarn build
```

프로젝트 전체를 `deploy/tools/3dtext/`로 복사합니다. 저장소 루트를 정적 서버에 직접 업로드해도 빌드 결과물 없이 그대로 동작합니다.

## 기술 스택

- 네이티브 HTML / CSS / ES Modules
- Three.js: 3D 렌더링, 모델링, 조명, 카메라 제어 등
- MDUI 2: UI 컴포넌트 및 스낵바
- TypeScript는 테스트 파일과 도구 스크립트에만 사용되며 런타임 앱에는 포함되지 않습니다

사용이나 개발 중 문제가 발생하면 편하게 Issue를 열어 주세요. 이용해 주셔서 감사합니다!

## 라이선스

MIT License
