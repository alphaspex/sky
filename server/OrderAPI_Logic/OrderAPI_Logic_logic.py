import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'order_data': 'dict'})
    ctx.outputs({'order_id': 'string', 'status': 'string', 'timestamp': 'string'})
    ctx.uses('json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    import hashlib
    import datetime
    order_data = inputs.get('order_data')
    if not isinstance(order_data, dict):
        return {'order_id': '', 'status': 'error: order_data must be a dict', 'timestamp': datetime.datetime.utcnow().isoformat()}
    if 'customer_id' not in order_data:
        return {'order_id': '', 'status': 'error: missing required field customer_id', 'timestamp': datetime.datetime.utcnow().isoformat()}
    if 'items' not in order_data:
        return {'order_id': '', 'status': 'error: missing required field items', 'timestamp': datetime.datetime.utcnow().isoformat()}
    if not order_data.get('items'):
        return {'order_id': '', 'status': 'error: items list is empty', 'timestamp': datetime.datetime.utcnow().isoformat()}
    try:
        serialized = json.dumps(order_data, sort_keys=True)
    except (TypeError, ValueError):
        return {'order_id': '', 'status': 'error: order_data contains non-serializable values', 'timestamp': datetime.datetime.utcnow().isoformat()}
    order_id = 'order-' + hashlib.sha256(serialized.encode('utf-8')).hexdigest()[:16]
    timestamp = datetime.datetime.utcnow().isoformat()
    return {'order_id': order_id, 'status': 'order_created', 'timestamp': timestamp}
# <<< handle
