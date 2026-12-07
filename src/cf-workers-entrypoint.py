from workers import asgi
from application import app

# entrypoint for cloudflare workers
Default = asgi.entrypoint(app)
