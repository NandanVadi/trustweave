# TrustWeave - Activity Logging (Phase 1)

activities = []

activity_1 = {
    "user": "nandan",
    "ip": "192.168.1.10",
    "time": "02:30 AM",
    "device": "Chrome on Mac",
    "risk": "HIGH",
    "reason": "Unusual login time"
}

activities.append(activity_1)

print("Recent Activities:")
for activity in activities:
    print(activity)