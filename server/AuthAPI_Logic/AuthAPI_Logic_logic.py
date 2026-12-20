import json
import re

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'email': 'string', 'password': 'string'})
    ctx.outputs({'status': 'string', 'token': 'string', 'user': 'dict'})
    ctx.uses('json')
    ctx.uses('re')
    ctx.data([])
# <<< declare_contract

# >>> handle
import re

def handle(inputs):
    email = inputs.get('email')
    password = inputs.get('password')

    if not email or not isinstance(email, str) or email.strip() == '':
        return {'status': 'invalid_email', 'token': '', 'user': {}}

    email_pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    if not re.match(email_pattern, email):
        return {'status': 'invalid_email', 'token': '', 'user': {}}

    if not password or not isinstance(password, str) or password.strip() == '':
        return {'status': 'weak_password', 'token': '', 'user': {}}

    if len(password) < 6:
        return {'status': 'weak_password', 'token': '', 'user': {}}

    local_part = email.split('@')[0]
    token = 'tok_' + local_part
    user = {'email': email, 'role': 'user'}

    return {'status': 'authenticated', 'token': token, 'user': user}
# <<< handle
