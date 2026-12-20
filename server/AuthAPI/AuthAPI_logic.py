import bcrypt
import jwt
import datetime

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'email': 'string', 'password': 'string'})
    ctx.outputs({'message': 'string', 'token': 'string', 'user_id': 'int'})
    ctx.uses('bcrypt')
    ctx.uses('jwt')
    ctx.uses('datetime')
    ctx.data('registration_metadata')
# <<< declare_contract

# >>> handle
def handle(inputs):
    email = inputs.get('email')
    password = inputs.get('password')

    if not email or not isinstance(email, str) or not email.strip():
        return {'_response': {'status': 400, 'body_bytes': b'{"error": "Missing or empty email"}', 'content_type': 'application/json'}}
    if not password or not isinstance(password, str) or not password.strip():
        return {'_response': {'status': 400, 'body_bytes': b'{"error": "Missing or empty password"}', 'content_type': 'application/json'}}

    email = email.strip()
    password = password.strip()

    if len(password) < 8:
        return {'_response': {'status': 400, 'body_bytes': b'{"error": "Password must be at least 8 characters"}', 'content_type': 'application/json'}}

    if '@' not in email or '.' not in email.split('@')[-1]:
        return {'_response': {'status': 400, 'body_bytes': b'{"error": "Invalid email format"}', 'content_type': 'application/json'}}

    users_db = inputs.get('users_db', [])
    if not isinstance(users_db, list):
        return {'_response': {'status': 500, 'body_bytes': b'{"error": "users_db is not a list"}', 'content_type': 'application/json'}}

    for user in users_db:
        if isinstance(user, dict) and user.get('email') == email:
            return {'_response': {'status': 409, 'body_bytes': b'{"error": "Email already registered"}', 'content_type': 'application/json'}}

    try:
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    except Exception:
        return {'_response': {'status': 500, 'body_bytes': b'{"error": "Password hashing failed"}', 'content_type': 'application/json'}}

    try:
        new_id = max([u.get('id', 0) for u in users_db if isinstance(u, dict)], default=0) + 1
        from datetime import datetime, timezone
        created_at = datetime.now(timezone.utc).isoformat()
        new_user = {'id': new_id, 'email': email, 'password_hash': password_hash, 'created_at': created_at}
        users_db.append(new_user)
    except Exception:
        return {'_response': {'status': 500, 'body_bytes': b'{"error": "Database insert failed"}', 'content_type': 'application/json'}}

    try:
        from datetime import datetime, timezone, timedelta
        payload = {
            'user_id': new_id,
            'exp': datetime.now(timezone.utc) + timedelta(hours=24)
        }
        token = jwt.encode(payload, 'secret_key', algorithm='HS256')
    except Exception:
        return {'_response': {'status': 500, 'body_bytes': b'{"error": "Token generation failed"}', 'content_type': 'application/json'}}

    try:
        metadata = f"Registration: email={email}, user_id={new_id}, created_at={created_at}"
        assets = inputs.get('_assets', {})
        if 'registration_metadata' in assets:
            assets['registration_metadata'] = metadata
    except Exception:
        return {'_response': {'status': 500, 'body_bytes': b'{"error": "Failed to write registration metadata"}', 'content_type': 'application/json'}}

    return {'token': token, 'user_id': new_id, 'message': 'Registration successful'}
# <<< handle
