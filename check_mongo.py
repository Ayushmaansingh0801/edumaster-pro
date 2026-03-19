import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def main():
    print("Checking MongoDB connection...")
    client = AsyncIOMotorClient('mongodb://localhost:27017')
    try:
        await client.admin.command('ping')
        print("Connected to MongoDB successfully!")
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")

if __name__ == "__main__":
    asyncio.run(main())
