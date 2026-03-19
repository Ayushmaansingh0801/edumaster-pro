from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from backend.app.models.user import UserCreate, UserResponse, UserInDB
from backend.app.core.security import get_password_hash, verify_password, create_access_token
from backend.app.core.database import database
from jose import jwt, JWTError
from backend.app.core.config import settings

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await database.users.find_one({"email": email})
    if user is None:
        raise credentials_exception
    return user

@router.post("/signup")
async def signup(user: UserCreate):
    existing_user = await database.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    user_dict = user.model_dump()
    user_dict["hashed_password"] = hashed_password
    del user_dict["password"]
    
    # Initialize default fields
    user_dict["enrolled_courses"] = []
    user_dict["completed_lectures"] = []
    user_dict["test_scores"] = []
    user_dict["badges"] = []
    user_dict["streak"] = 0
    user_dict["is_blocked"] = False
    user_dict["created_at"] = datetime.utcnow()
    
    result = await database.users.insert_one(user_dict)
    
    return {
        "message": "User created successfully",
        "email": user.email,
        "id": str(result.inserted_id)
    }

@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    # Hardcoded Admin Check
    ADMIN_EMAIL = "ayushmaan0801@gmail.com"
    ADMIN_PASSWORD = "9109832374" # In production, this should be in hashed form or .env

    if form_data.username == ADMIN_EMAIL and form_data.password == ADMIN_PASSWORD:
        # Check if admin already exists in DB, if not create a minimal entry
        admin_user = await database.users.find_one({"email": ADMIN_EMAIL})
        if not admin_user:
            admin_data = {
                "name": "Ayushmaan (Admin)",
                "email": ADMIN_EMAIL,
                "hashed_password": get_password_hash(ADMIN_PASSWORD),
                "role": "admin",
                "is_blocked": False,
                "created_at": datetime.utcnow(),
                "enrolled_courses": [],
                "completed_lectures": [],
                "test_scores": [],
                "badges": [],
                "streak": 0
            }
            result = await database.users.insert_one(admin_data)
            admin_user = admin_data
            admin_user["_id"] = result.inserted_id

        access_token = create_access_token(subject=ADMIN_EMAIL, role="admin")
        return {
            "access_token": access_token, 
            "token_type": "bearer", 
            "role": "admin", 
            "email": ADMIN_EMAIL, 
            "name": admin_user.get("name", "Admin"),
            "id": str(admin_user["_id"]),
            "enrolled_courses": admin_user.get("enrolled_courses", []),
            "completed_lectures": admin_user.get("completed_lectures", [])
        }

    user = await database.users.find_one({"email": form_data.username})
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = create_access_token(subject=user["email"], role=user["role"])
    return {
        "access_token": access_token, 
        "token_type": "bearer", 
        "role": user["role"], 
        "email": user["email"], 
        "name": user["name"],
        "id": str(user["_id"]),
        "enrolled_courses": user.get("enrolled_courses", []),
        "completed_lectures": user.get("completed_lectures", [])
    }
