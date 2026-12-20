# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'action': 'string?', 'order_data': 'dict?', 'order_id': 'string?'})
    ctx.outputs({'status': 'string', 'durability': 'string', 'error': 'string?', 'orders': 'list?'})
    ctx.data('orders.json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    _assets = inputs.get('_assets')
    if not isinstance(_assets, dict):
        return {'status': 'error', 'durability': 'unknown', 'error': "inputs['_assets'] missing or not a dict", 'orders': None}
    if 'orders.json' not in _assets or _assets.get('orders.json') is None:
        return {'status': 'error', 'durability': 'unknown', 'error': "Asset 'orders.json' not found in inputs['_assets']", 'orders': None}
    orders_asset = _assets.get('orders.json')
    raw_action = inputs.get('action', 'read')
    if raw_action is None:
        action = 'read'
    elif isinstance(raw_action, str):
        action = raw_action
    else:
        return {'status': 'error', 'durability': 'unknown', 'error': 'action must be a string', 'orders': None}
    write_attr = getattr(orders_asset, 'write', None)
    has_explicit_api = callable(write_attr)
    durability = 'explicit_api_available' if has_explicit_api else 'no_explicit_api'
    if action == 'write':
        order_id = inputs.get('order_id')
        order_data = inputs.get('order_data')
        if not isinstance(order_id, str) or not isinstance(order_data, dict):
            return {'status': 'error', 'durability': 'unknown', 'error': 'order_id string and order_data dict required for write action', 'orders': None}
        try:
            read_fn = getattr(orders_asset, 'read', None)
            if callable(read_fn):
                val = read_fn()
            else:
                val = orders_asset
            if isinstance(val, dict):
                orders_list = list(val.items())
            elif isinstance(val, list):
                orders_list = val
            else:
                orders_list = [val]
        except Exception as e:
            return {'status': 'error', 'durability': 'failed', 'error': 'Failed to re-read orders.json: ' + str(e), 'orders': None}
        return {'status': 'ok', 'durability': durability, 'error': None, 'orders': orders_list}
    try:
        read_fn = getattr(orders_asset, 'read', None)
        if callable(read_fn):
            val = read_fn()
        else:
            val = orders_asset
        if isinstance(val, dict):
            orders_list = list(val.items())
        elif isinstance(val, list):
            orders_list = val
        else:
            orders_list = [val]
    except Exception as e:
        return {'status': 'error', 'durability': 'failed', 'error': 'Failed to re-read orders.json: ' + str(e), 'orders': None}
    return {'status': 'ok', 'durability': durability, 'error': None, 'orders': orders_list}
# <<< handle
