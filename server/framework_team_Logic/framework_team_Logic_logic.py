# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'action': 'string?', 'order_data': 'dict?', 'order_id': 'string?'})
    ctx.outputs({'durability': 'string', 'error': 'string?', 'orders': 'list?', 'status': 'string'})
    ctx.data('orders.json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    action = inputs.get('action')
    order_data = inputs.get('order_data')
    order_id = inputs.get('order_id')
    asset = inputs.get('_assets', {})
    orders_asset = asset.get('orders.json')

    def read_orders():
        if orders_asset is None:
            return []
        raw = orders_asset.read()
        if not raw:
            return []
        try:
            data = json.loads(raw)
        except (json.JSONDecodeError, TypeError):
            return None
        if not isinstance(data, list):
            return None
        return data

    def write_orders(orders):
        try:
            orders_asset.write(json.dumps(orders))
            return True
        except Exception:
            return False

    if action is None:
        return {'status': 'error', 'error': 'missing action', 'durability': 'failed', 'orders': None}

    if action == 'list':
        orders = read_orders()
        if orders is None:
            return {'status': 'error', 'error': 'invalid JSON in orders.json', 'durability': 'failed', 'orders': None}
        return {'status': 'ok', 'error': None, 'durability': 'persisted', 'orders': orders}

    if action == 'create':
        if order_data is None:
            return {'status': 'error', 'error': 'missing order_data for create', 'durability': 'failed', 'orders': None}
        orders = read_orders()
        if orders is None:
            return {'status': 'error', 'error': 'invalid JSON in orders.json', 'durability': 'failed', 'orders': None}
        if any(o.get('id') == order_data.get('id') for o in orders):
            return {'status': 'error', 'error': 'order_id already exists', 'durability': 'failed', 'orders': None}
        orders.append(order_data)
        if not write_orders(orders):
            return {'status': 'error', 'error': 'asset write failure for orders.json', 'durability': 'failed', 'orders': None}
        return {'status': 'ok', 'error': None, 'durability': 'persisted', 'orders': orders}

    if action == 'update':
        if order_id is None:
            return {'status': 'error', 'error': 'missing order_id for update', 'durability': 'failed', 'orders': None}
        if order_data is None:
            return {'status': 'error', 'error': 'missing order_data for update', 'durability': 'failed', 'orders': None}
        orders = read_orders()
        if orders is None:
            return {'status': 'error', 'error': 'invalid JSON in orders.json', 'durability': 'failed', 'orders': None}
        found = False
        for i, o in enumerate(orders):
            if o.get('id') == order_id:
                orders[i] = order_data
                found = True
                break
        if not found:
            return {'status': 'error', 'error': 'order_id not found', 'durability': 'failed', 'orders': None}
        if not write_orders(orders):
            return {'status': 'error', 'error': 'asset write failure for orders.json', 'durability': 'failed', 'orders': None}
        return {'status': 'ok', 'error': None, 'durability': 'persisted', 'orders': orders}

    if action == 'delete':
        if order_id is None:
            return {'status': 'error', 'error': 'missing order_id for delete', 'durability': 'failed', 'orders': None}
        orders = read_orders()
        if orders is None:
            return {'status': 'error', 'error': 'invalid JSON in orders.json', 'durability': 'failed', 'orders': None}
        new_orders = [o for o in orders if o.get('id') != order_id]
        if len(new_orders) == len(orders):
            return {'status': 'error', 'error': 'order_id not found', 'durability': 'failed', 'orders': None}
        if not write_orders(new_orders):
            return {'status': 'error', 'error': 'asset write failure for orders.json', 'durability': 'failed', 'orders': None}
        return {'status': 'ok', 'error': None, 'durability': 'persisted', 'orders': new_orders}

    return {'status': 'error', 'error': 'unrecognized action', 'durability': 'failed', 'orders': None}
# <<< handle
