from starlette.testclient import TestClient
from backend.app.main import app
from backend.app.services.ai.cache import ai_cache
from backend.app.services.ai.facts import fact_retriever

client = TestClient(app)


def test_capital_of_india_fact_retrieval():
    results = fact_retriever.retrieve("What is the capital of India?", limit=3)
    assert len(results) > 0
    assert "New Delhi" in results[0].answer
    assert "False" not in results[0].answer


def test_capital_of_india_ask_endpoint():
    resp = client.post(
        "/api/v1/ask",
        json={"question": "What is the capital of India?", "provider": "openrouter", "level": 1, "language": "en"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "New Delhi" in data["explanation"]["answer"]
    assert "False" not in data["explanation"]["answer"]


def test_cache_key_isolated_by_language():
    k_en = ai_cache.compute_key("What is photosynthesis?", 2, "m1", ["sci-0001"], language="en")
    k_hi = ai_cache.compute_key("What is photosynthesis?", 2, "m1", ["sci-0001"], language="hi")
    k_or = ai_cache.compute_key("What is photosynthesis?", 2, "m1", ["sci-0001"], language="or")
    assert k_en != k_hi
    assert k_en != k_or
    assert k_hi != k_or


def test_unknown_api_route_returns_404():
    resp = client.get("/api/v1/nonexistent-route-xyz")
    assert resp.status_code == 404


def test_admin_login_respects_forwarded_ip_header():
    resp = client.post(
        "/api/v1/admin/login",
        json={"admin_id": "AOG", "password": "A@874"},
        headers={"X-Forwarded-For": "198.51.100.44"},
    )
    assert resp.status_code == 403
    data = resp.json()
    assert data["code"] == "FIREWALL_IP_BLOCKED"
