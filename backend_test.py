import requests
import sys
from datetime import datetime
import json

class HealthcareAPITester:
    def __init__(self, base_url="https://careconnect-347.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, params=params)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")

            self.test_results.append({
                "name": name,
                "success": success,
                "status_code": response.status_code,
                "expected_status": expected_status
            })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "name": name,
                "success": False,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_ai_summary_generation(self):
        """Test AI summary generation with different keywords"""
        test_cases = [
            {
                "description": "I have severe chest pain and difficulty breathing",
                "medical_issue": "Emergency",
                "expected_priority": "High"
            },
            {
                "description": "I'm feeling anxious and stressed lately",
                "medical_issue": "Mental Health", 
                "expected_priority": "Medium"
            },
            {
                "description": "I have a fever and cough for 3 days",
                "medical_issue": "General Consultation",
                "expected_priority": "Medium"
            },
            {
                "description": "I need help with my regular medication",
                "medical_issue": "Medication Support",
                "expected_priority": "Low"
            }
        ]

        all_passed = True
        for i, case in enumerate(test_cases):
            success, response = self.run_test(
                f"AI Summary - Case {i+1} ({case['expected_priority']} Priority)",
                "POST",
                "generate-summary",
                200,
                params={
                    "description": case["description"],
                    "medical_issue": case["medical_issue"]
                }
            )
            
            if success:
                actual_priority = response.get("priority", "")
                if actual_priority == case["expected_priority"]:
                    print(f"   ✅ Priority correct: {actual_priority}")
                else:
                    print(f"   ❌ Priority mismatch: expected {case['expected_priority']}, got {actual_priority}")
                    all_passed = False
            else:
                all_passed = False

        return all_passed

    def test_create_patient_request(self):
        """Test creating a patient support request"""
        patient_data = {
            "full_name": "John Doe",
            "age": 35,
            "contact_number": "+1234567890",
            "email": "john.doe@example.com",
            "medical_issue": "Emergency",
            "description": "I have severe chest pain and need immediate help",
            "location": "New York, NY"
        }

        success, response = self.run_test(
            "Create Patient Request",
            "POST",
            "patient",
            200,
            data=patient_data
        )

        if success:
            # Verify response contains required fields
            required_fields = ["id", "full_name", "ai_summary", "priority", "timestamp"]
            missing_fields = [field for field in required_fields if field not in response]
            if missing_fields:
                print(f"   ❌ Missing fields in response: {missing_fields}")
                return False
            else:
                print(f"   ✅ All required fields present")
                print(f"   AI Summary: {response.get('ai_summary', '')[:100]}...")
                print(f"   Priority: {response.get('priority', '')}")
                return True

        return success

    def test_get_patients(self):
        """Test retrieving all patient requests"""
        success, response = self.run_test(
            "Get All Patients",
            "GET", 
            "patients",
            200
        )

        if success:
            if isinstance(response, list):
                print(f"   ✅ Retrieved {len(response)} patient records")
                return True
            else:
                print(f"   ❌ Expected list, got {type(response)}")
                return False

        return success

    def test_create_volunteer_registration(self):
        """Test creating a volunteer registration"""
        volunteer_data = {
            "name": "Jane Smith",
            "skills": "Nursing, First Aid, CPR Certified",
            "availability": "Weekends and evenings",
            "contact": "jane.smith@example.com",
            "area_of_service": "Emergency Response"
        }

        success, response = self.run_test(
            "Create Volunteer Registration",
            "POST",
            "volunteer",
            200,
            data=volunteer_data
        )

        if success:
            # Verify response contains required fields
            required_fields = ["id", "name", "skills", "timestamp"]
            missing_fields = [field for field in required_fields if field not in response]
            if missing_fields:
                print(f"   ❌ Missing fields in response: {missing_fields}")
                return False
            else:
                print(f"   ✅ All required fields present")
                return True

        return success

    def test_get_volunteers(self):
        """Test retrieving all volunteer registrations"""
        success, response = self.run_test(
            "Get All Volunteers",
            "GET",
            "volunteers", 
            200
        )

        if success:
            if isinstance(response, list):
                print(f"   ✅ Retrieved {len(response)} volunteer records")
                return True
            else:
                print(f"   ❌ Expected list, got {type(response)}")
                return False

        return success

def main():
    print("🏥 Healthcare Support API Testing")
    print("=" * 50)
    
    # Setup
    tester = HealthcareAPITester()

    # Run all tests
    print("\n📋 Running Backend API Tests...")
    
    # Test API availability
    tester.test_root_endpoint()
    
    # Test AI summary generation with different scenarios
    tester.test_ai_summary_generation()
    
    # Test patient request creation and retrieval
    tester.test_create_patient_request()
    tester.test_get_patients()
    
    # Test volunteer registration and retrieval
    tester.test_create_volunteer_registration()
    tester.test_get_volunteers()

    # Print final results
    print(f"\n📊 Test Results Summary")
    print("=" * 30)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Print detailed results
    print(f"\n📋 Detailed Results:")
    for result in tester.test_results:
        status = "✅ PASS" if result["success"] else "❌ FAIL"
        print(f"  {status} - {result['name']}")
        if not result["success"] and "error" in result:
            print(f"    Error: {result['error']}")

    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())