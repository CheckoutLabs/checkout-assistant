import os
from workers import asgi, env

# load secrets into env
for key, value in env.to_py().items():
    if isinstance(value, str):
        os.environ[key] = value

from application import app

# entrypoint for cloudflare workers
Default = asgi.entrypoint(app)
