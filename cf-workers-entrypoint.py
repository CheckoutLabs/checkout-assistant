from workers import asgi
from src.application import app

# entrypoint for cloudflare workers
Default = asgi.entrypoint(app)
