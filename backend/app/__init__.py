from flask import Flask
from flask_cors import CORS


def create_app():
    app = Flask(__name__)
    CORS(app, supports_credentials=True)

    from endpoints import create_endpoints
    create_endpoints(app)

    return app