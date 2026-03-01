from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING
import os
from datetime import datetime
from typing import Optional, List

app = FastAPI(title="Laboratory Service")

MONGO_URL = os.getenv("MONGO_URL", "mongodb://root:rootpassword@localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.laboratory_db

# MongoDB collections
tests_collection = db.lab_tests
results_collection = db.test_results

# Models
class TestRequest(BaseModel):
    patient_id: int
    test_name: str
    test_code: str
    requested_by_doctor_id: int
    notes: Optional[str] = None

class TestResult(BaseModel):
    test_id: str
    result_value: str
    unit: Optional[str] = None
    reference_range: Optional[str] = None
    interpretation: Optional[str] = None
    notes: Optional[str] = None

class LabTest(BaseModel):
    id: Optional[str] = None
    patient_id: int
    test_name: str
    test_code: str
    requested_by_doctor_id: int
    status: str = "PENDING"
    notes: Optional[str] = None
    created_at: datetime = None
    updated_at: datetime = None

@app.on_event("startup")
async def startup_db_client():
    print("Connected to MongoDB")
    # Create indexes
    await tests_collection.create_index([("patient_id", ASCENDING)])
    await tests_collection.create_index([("status", ASCENDING)])
    await results_collection.create_index([("test_id", ASCENDING)])

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

@app.get("/")
def read_root():
    return {"message": "Laboratory Service API is running"}

@app.post("/api/laboratory/tests", response_model=dict, status_code=status.HTTP_201_CREATED)
async def create_test(test: TestRequest):
    """Create a new lab test request"""
    test_doc = {
        "patient_id": test.patient_id,
        "test_name": test.test_name,
        "test_code": test.test_code,
        "requested_by_doctor_id": test.requested_by_doctor_id,
        "status": "PENDING",
        "notes": test.notes,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    result = await tests_collection.insert_one(test_doc)
    return {
        "id": str(result.inserted_id),
        "message": "Test request created successfully"
    }

@app.get("/api/laboratory/tests/{test_id}")
async def get_test(test_id: str):
    """Retrieve a specific lab test"""
    from bson.objectid import ObjectId
    try:
        test = await tests_collection.find_one({"_id": ObjectId(test_id)})
        if not test:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Test not found")
        test["id"] = str(test["_id"])
        return test
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

@app.get("/api/laboratory/tests/patient/{patient_id}")
async def get_patient_tests(patient_id: int):
    """Retrieve all tests for a patient"""
    tests = await tests_collection.find({"patient_id": patient_id}).to_list(None)
    for test in tests:
        test["id"] = str(test["_id"])
    return tests

@app.get("/api/laboratory/tests")
async def get_all_tests():
    """Retrieve all lab tests"""
    tests = await tests_collection.find().to_list(None)
    for test in tests:
        test["id"] = str(test["_id"])
    return tests

@app.get("/api/laboratory/tests/status/{status}")
async def get_tests_by_status(status: str):
    """Retrieve tests by status"""
    tests = await tests_collection.find({"status": status}).to_list(None)
    for test in tests:
        test["id"] = str(test["_id"])
    return tests

@app.post("/api/laboratory/tests/{test_id}/results")
async def add_test_results(test_id: str, result: TestResult):
    """Add results to a lab test"""
    from bson.objectid import ObjectId
    try:
        # Update test status
        await tests_collection.update_one(
            {"_id": ObjectId(test_id)},
            {
                "$set": {
                    "status": "COMPLETED",
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        # Store results
        result_doc = {
            "test_id": test_id,
            "result_value": result.result_value,
            "unit": result.unit,
            "reference_range": result.reference_range,
            "interpretation": result.interpretation,
            "notes": result.notes,
            "created_at": datetime.utcnow()
        }
        result_id = await results_collection.insert_one(result_doc)
        
        return {
            "id": str(result_id.inserted_id),
            "message": "Results added successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

@app.get("/api/laboratory/results/{test_id}")
async def get_test_results(test_id: str):
    """Retrieve results for a test"""
    results = await results_collection.find({"test_id": test_id}).to_list(None)
    for r in results:
        r["id"] = str(r["_id"])
    return results

@app.put("/api/laboratory/tests/{test_id}/status/{new_status}")
async def update_test_status(test_id: str, new_status: str):
    """Update test status"""
    from bson.objectid import ObjectId
    try:
        result = await tests_collection.update_one(
            {"_id": ObjectId(test_id)},
            {
                "$set": {
                    "status": new_status,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Test not found")
        return {"message": "Status updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

@app.get("/api/laboratory/test")
def test_endpoint():
    return "Laboratory Service is up and running!"
