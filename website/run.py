"""
EMCD Web Application - Main Entry Point
Run this file to start the Flask development server
"""

from app import create_app
import os

# Create Flask application
app = create_app()

if __name__ == '__main__':
    # Configuration
    debug = os.getenv('FLASK_DEBUG', True)
    port = int(os.getenv('FLASK_PORT', 5000))
    host = os.getenv('FLASK_HOST', '0.0.0.0')
    
    # Start development server
    app.run(
        host=host,
        port=port,
        debug=debug,
        use_reloader=True
    )
