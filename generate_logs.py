import datetime
import random

endpoints = [
    ("/api/v1/tasks/", "GET"),
    ("/api/v1/tasks/", "POST"),
    ("/api/v1/tasks/", "POST"), # More POSTs than DELETEs
    ("/api/v1/tasks/1/", "DELETE"),
    ("/api/v1/notes/", "GET"),
    ("/api/v1/notes/", "POST"),
    ("/api/v1/auth/login/", "POST"),
    ("/api/v1/auth/register/", "POST"),
    ("/admin/", "GET"),
    ("/swagger/", "GET"),
]

status_codes = [200, 200, 200, 201, 201, 400, 401, 403, 301]
methods = ["GET", "POST", "OPTIONS", "DELETE", "PUT"]

start_time = datetime.datetime.now() - datetime.timedelta(hours=2)

log_lines = [
    "System check identified no issues (0 silenced).",
    f"{start_time.strftime('%B %d, %Y - %H:%M:%S')}",
    "Django version 6.0.2, using settings 'core.settings'",
    "Starting development server at http://127.0.0.1:8001/",
    "Quit the server with CTRL-BREAK.",
]

for i in range(150): # Generate 150 requests
    delta = datetime.timedelta(seconds=random.randint(1, 120))
    start_time += delta
    endpoint, method = random.choice(endpoints)
    status = 200
    if method == "POST":
        status = 201 if random.random() > 0.2 else 400
    elif method == "GET":
        status = 200
    elif "auth" in endpoint:
        status = 200 if random.random() > 0.1 else 401
    
    # Add some OPTIONS requests (browser preflight)
    if random.random() > 0.7:
         log_lines.append(f"[{start_time.strftime('%d/%b/%Y %H:%M:%S')}] \"OPTIONS {endpoint} HTTP/1.1\" 200 0")
         start_time += datetime.timedelta(milliseconds=random.randint(10, 500))

    log_lines.append(f"[{start_time.strftime('%d/%b/%Y %H:%M:%S')}] \"{method} {endpoint} HTTP/1.1\" {status} {random.randint(50, 5000)}")

with open("server.log", "w") as f:
    f.write("\n".join(log_lines))

print("Log file generated.")
