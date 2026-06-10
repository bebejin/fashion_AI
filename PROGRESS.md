# 현재까지 진행 상황 및 남은 작업

## 지금 뭘 만들었나

프로젝트 proposal의 전체 AI 파이프라인 중 **인터페이스(대시보드) 부분**을 먼저 구현했다.  
AI 모델(Diffusion, ViT, UMAP)은 아직 없으므로, 백엔드는 가짜 응답(Mock)을 반환하도록 만들었다.  
나중에 실제 모델이 완성되면 백엔드 함수만 교체하면 된다.

---

## 폴더 구조

```
fashion-dashboard/
├── frontend (React + Vite)
│   └── src/
│       ├── App.jsx                   ← 전체 레이아웃, 상태 관리
│       ├── api/client.js             ← 백엔드 API 호출 함수
│       └── components/
│           ├── Header.jsx            ← 상단 헤더
│           ├── SeasonSelector.jsx    ← 계절 선택 (봄/가을·여름·겨울)
│           ├── SituationSelector.jsx ← 상황 선택 (면접·일상·소개팅)
│           ├── GeneratedImageCard.jsx← 생성 이미지 표시 + 재생성 버튼
│           ├── ScoreGauge.jsx        ← 날씨·상황 적합도 게이지 차트
│           ├── OutfitDescription.jsx ← 코디 설명 텍스트 + 아이템 태그
│           └── MatrixGrid.jsx        ← 3×3 전체 시나리오 그리드
│
└── backend (Python FastAPI)
    └── main.py                       ← Mock API 서버 (4개 엔드포인트)
```

---

## 화면에서 할 수 있는 것

1. **계절 선택** — 봄/가을 · 여름 · 겨울 중 하나 클릭
2. **상황 선택** — 면접 · 일상/출근 · 소개팅 중 하나 클릭
3. **추천받기 버튼** — 둘 다 선택해야 활성화됨
4. **결과 확인** — 생성된 코디 이미지 + 날씨/상황 적합도 점수 + 코디 설명
5. **재생성** — 같은 조건으로 다시 요청
6. **3×3 매트릭스** — "전체 결과 불러오기" 버튼으로 9개 시나리오 그리드 확인, 셀 클릭 시 상세 팝업

---

## 백엔드 API (현재 Mock 상태)

| 엔드포인트 | 현재 동작 | 나중에 교체할 내용 |
|---|---|---|
| `POST /recommend` | Unsplash 이미지 URL + 하드코딩 프롬프트 반환 | Prompt Engineering → Stable Diffusion 호출 |
| `POST /evaluate` | 시드 기반 랜덤 점수(0~99) 반환 | ViT 인코딩 → UMAP 투영 → centroid 거리 계산 |
| `GET /matrix` | 9개 시나리오 Mock 결과 반환 | 사전 생성된 결과 캐시 파일 로드 |

---

## 실행 방법

터미널 2개 필요.

**터미널 1 — 백엔드**
```bash
cd fashion-dashboard/backend
python -m uvicorn main:app --port 8000 --reload
```

**터미널 2 — 프론트엔드**
```bash
cd fashion-dashboard
npm run dev
```

브라우저에서 `http://localhost:5173` 열기.  
백엔드를 먼저 켜야 추천 버튼이 동작한다.

---

## 남은 작업 (AI 파이프라인 연결)

### 1순위 — Diffusion 이미지 생성 연결
`backend/main.py`의 `post_recommend()` 함수 안을 교체한다.

```python
# 현재 (Mock)
image_url = PLACEHOLDER_IMAGES.get((req.situation, req.season), ...)

# 교체할 내용
prompt = build_prompt(req.situation, req.season)   # 프롬프트 생성
image = call_diffusion_api(prompt)                  # Stable Diffusion 호출
image_base64 = encode_to_base64(image)
```

→ 프론트는 `image_url` 대신 `image_base64`를 받아 `<img src="data:image/png;base64,...">` 로 표시하면 됨  
→ `GeneratedImageCard.jsx`의 `imageUrl` prop을 base64로 바꾸는 한 줄만 수정

---

### 2순위 — ViT + UMAP 평가 점수 연결
`backend/main.py`의 `post_evaluate()` 함수 안을 교체한다.

```python
# 현재 (Mock)
weather_score, situation_score = mock_score(req.situation, req.season)

# 교체할 내용
embedding = vit_encode(req.image_base64)            # ViT 인코딩
weather_score = umap_distance(embedding, "weather", req.season)
situation_score = umap_distance(embedding, "situation", req.situation)
```

→ 프론트 `ScoreGauge` 컴포넌트는 그대로 사용 가능, 값만 실제로 바뀜

---

### 3순위 — 3×3 매트릭스 실제 결과로 교체
9개 시나리오를 사전에 생성해 `backend/data/matrix_cache.json`에 저장해두고,  
`get_matrix()`에서 그 파일을 읽어 반환하도록 바꾼다.

---

### 선택 사항
- [ ] 프롬프트 내용을 UI에서 직접 편집할 수 있게 하기
- [ ] UMAP 2D 산점도 시각화 (`LatentSpaceViewer` 컴포넌트 추가)
- [ ] 발표용 오프라인 모드 (API 없이 캐시된 결과만 보여주는 모드)
