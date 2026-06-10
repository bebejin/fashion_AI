"""
Fashion AI Dashboard — Mock Backend (FastAPI)

나중에 실제 AI 파이프라인으로 교체할 부분:
  - /recommend: Diffusion model 이미지 생성
  - /evaluate:  ViT 인코딩 + UMAP 거리 계산
"""
import random
import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Fashion AI Mock API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class RecommendRequest(BaseModel):
    season: str      # "Spring/Fall" | "Summer" | "Winter"
    situation: str   # "Interview" | "Daily" | "Date"

class EvaluateRequest(BaseModel):
    image_base64: str
    season: str
    situation: str


# ---------------------------------------------------------------------------
# Mock data
# ---------------------------------------------------------------------------

PLACEHOLDER_IMAGES = {
    ("Interview", "Spring/Fall"): "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    ("Interview", "Summer"):      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    ("Interview", "Winter"):      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    ("Daily",     "Spring/Fall"): "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    ("Daily",     "Summer"):      "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&q=80",
    ("Daily",     "Winter"):      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80",
    ("Date",      "Spring/Fall"): "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=400&q=80",
    ("Date",      "Summer"):      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80",
    ("Date",      "Winter"):      "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&q=80",
}

OUTFIT_DESCRIPTIONS = {
    ("Interview", "Spring/Fall"): (
        "봄·가을 면접에 어울리는 클래식한 비즈니스 코디입니다. 네이비 수트와 화이트 셔츠로 신뢰감을 주세요.",
        ["네이비 수트", "화이트 셔츠", "넥타이", "구두"],
    ),
    ("Interview", "Summer"): (
        "무더운 여름 면접에도 격식을 유지할 수 있는 린넨 수트 코디입니다. 소재로 더위를 이기세요.",
        ["린넨 블레이저", "슬림 슬랙스", "밝은 셔츠", "로퍼"],
    ),
    ("Interview", "Winter"): (
        "겨울 면접을 위한 보온성과 격식을 모두 잡은 코디입니다. 울 수트 위에 오버코트를 더하세요.",
        ["울 수트", "오버코트", "두꺼운 타이", "방수 구두"],
    ),
    ("Daily", "Spring/Fall"): (
        "출근하기 좋은 봄·가을 스마트 캐주얼입니다. 레이어드로 일교차에 대비하세요.",
        ["셔츠 재킷", "기본 티셔츠", "치노 팬츠", "스니커즈"],
    ),
    ("Daily", "Summer"): (
        "더운 여름 일상 코디입니다. 통기성 좋은 소재로 쾌적하게 하루를 보내세요.",
        ["반소매 셔츠", "면 반바지", "슬리퍼형 샌들", "경량 백팩"],
    ),
    ("Daily", "Winter"): (
        "추운 겨울에도 스타일을 포기하지 않는 코디입니다. 패딩과 니트로 레이어드하세요.",
        ["패딩 점퍼", "두꺼운 니트", "데님 팬츠", "부츠"],
    ),
    ("Date", "Spring/Fall"): (
        "봄·가을 소개팅에 딱 맞는 스마트 캐주얼입니다. 산뜻한 색감으로 좋은 인상을 남기세요.",
        ["스마트 캐주얼 셋업", "로퍼", "미니 숄더백"],
    ),
    ("Date", "Summer"): (
        "화창한 여름 소개팅에는 밝고 시원한 코디로 첫인상을 공략하세요.",
        ["플로럴 원피스", "에스파드리유", "미니 크로스백", "선글라스"],
    ),
    ("Date", "Winter"): (
        "눈 오는 날 소개팅에 딱 맞는 로맨틱한 겨울 코디입니다.",
        ["울 코트", "터틀넥 니트", "미디 스커트", "부츠"],
    ),
}

SEASON_PROMPT = {
    "Spring/Fall": "mild spring/autumn weather around 15°C, partly cloudy",
    "Summer":      "hot sunny summer day around 28°C",
    "Winter":      "cold winter day around -2°C, possibly snowy",
}

SITUATION_PROMPT = {
    "Interview": "a formal job interview",
    "Daily":     "a casual daily outing or commute",
    "Date":      "a romantic date night",
}


def mock_score(situation: str, season: str) -> tuple[int, int]:
    """Mock 점수 — 나중에 ViT + UMAP 거리 계산으로 교체"""
    random.seed(hash((situation, season)))
    s_base = {"Interview": 88, "Daily": 80, "Date": 82}.get(situation, 75)
    w_base = {"Spring/Fall": 82, "Summer": 78, "Winter": 75}.get(season, 78)
    return (
        max(10, min(99, w_base + random.randint(-6, 8))),
        max(10, min(99, s_base + random.randint(-6, 8))),
    )


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@app.post("/recommend")
async def post_recommend(req: RecommendRequest):
    """TODO: Prompt Engineering → Stable Diffusion API 호출"""
    await asyncio.sleep(1.5)

    art = "an" if req.situation == "Interview" else "a"
    prompt = (
        f"A highly detailed fashion photography image of a stylish outfit for "
        f"{art} {SITUATION_PROMPT[req.situation]} in {SEASON_PROMPT[req.season]}. "
        f"Clothing only, clean light gray background, 8k resolution."
    )
    image_url = PLACEHOLDER_IMAGES.get(
        (req.situation, req.season),
        f"https://picsum.photos/seed/{req.situation}{req.season}/400/500",
    )
    return {"image_url": image_url, "image_base64": "", "prompt": prompt}


@app.post("/evaluate")
async def post_evaluate(req: EvaluateRequest):
    """TODO: ViT 인코딩 → UMAP 투영 → centroid 거리 계산"""
    await asyncio.sleep(0.5)

    weather_score, situation_score = mock_score(req.situation, req.season)
    desc, items = OUTFIT_DESCRIPTIONS.get(
        (req.situation, req.season), ("추천 코디입니다.", [])
    )
    return {
        "weather_score": weather_score,
        "situation_score": situation_score,
        "description": desc,
        "items": items,
    }


@app.get("/matrix")
async def get_matrix():
    """TODO: 사전 생성된 9개 시나리오 결과 캐시 파일 로드로 교체"""
    await asyncio.sleep(0.5)
    results = []
    for sit in ["Interview", "Daily", "Date"]:
        for sea in ["Spring/Fall", "Summer", "Winter"]:
            ws, ss = mock_score(sit, sea)
            desc, items = OUTFIT_DESCRIPTIONS.get((sit, sea), ("추천 코디입니다.", []))
            results.append({
                "situation": sit,
                "season": sea,
                "image_url": PLACEHOLDER_IMAGES.get(
                    (sit, sea), f"https://picsum.photos/seed/{sit}{sea}/200/250"
                ),
                "weather_score": ws,
                "situation_score": ss,
                "description": desc,
                "items": items,
            })
    return {"results": results}
