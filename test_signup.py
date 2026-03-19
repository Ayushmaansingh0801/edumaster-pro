import asyncio
import httpx

async def test_signup():
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                "http://localhost:8000/auth/signup",
                json={
                    "name": "Test User",
                    "email": "test@example.com",
                    "password": "password123",
                    "role": "student"
                }
            )
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.json()}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(test_signup())
