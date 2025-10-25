from functools import wraps
from flask import request, jsonify
from config import Config


def require_api_key(f):
    """
    Decorator to require API key authentication

    Checks for 'Authorization' header with format: 'Bearer YOUR_API_KEY'
    Returns 401 if missing or invalid
    """
    @wraps(f)
    def decorated_function(*args, **kwargs):
        
        auth_header = request.headers.get('Authorization')
        
        
        if not auth_header:
            return jsonify({
                'error': {
                    'code': 'MISSING_API_KEY',
                    'message': 'Authorization header is required'
                }
            }), 401
        
        
        if not auth_header.startswith('Bearer '):
            return jsonify({
                'error': {
                    'code': 'INVALID_AUTH_FORMAT',
                    'message': 'Authorization header must be in format: Bearer YOUR_API_KEY'
                }
            }), 401
        
        
        api_key = auth_header[7:]  
        
        
        if not api_key:
            return jsonify({
                'error': {
                    'code': 'MISSING_API_KEY',
                    'message': 'API key cannot be empty'
                }
            }), 401
        
        
        if api_key not in Config.VALID_API_KEYS:
            return jsonify({
                'error': {
                    'code': 'INVALID_API_KEY',
                    'message': 'The provided API key is invalid'
                }
            }), 401
        
        
        return f(*args, **kwargs)

    return decorated_function