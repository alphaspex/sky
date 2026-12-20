import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'item_id': 'string', 'operation': 'string', 'quantity': 'float', 'route_id': 'string'})
    ctx.outputs({'status': 'string', 'message': 'string?'})
    ctx.uses('json')
    ctx.data([])
# <<< declare_contract

# >>> handle
import json

def handle(inputs):
    route_id = inputs.get('route_id')
    item_id = inputs.get('item_id')
    operation = inputs.get('operation')
    quantity = inputs.get('quantity')

    if route_id != 'inventory-001':
        return {'status': 'error', 'message': 'Invalid route_id'}

    if not item_id:
        return {'status': 'error', 'message': 'item_id is required'}

    if not operation:
        return {'status': 'error', 'message': 'operation is required'}

    if operation not in ('add', 'remove'):
        return {'status': 'error', 'message': 'operation must be add or remove'}

    if quantity is None:
        return {'status': 'error', 'message': 'quantity is required'}

    try:
        quantity = float(quantity)
    except (TypeError, ValueError):
        return {'status': 'error', 'message': 'quantity must be a number'}

    if quantity <= 0:
        return {'status': 'error', 'message': 'quantity must be positive'}

    # In-memory stock tracking (single-process scope)
    if not hasattr(handle, '_stock'):
        handle._stock = {}
    if not hasattr(handle, '_lock'):
        import threading
        handle._lock = threading.Lock()

    with handle._lock:
        current = handle._stock.get(item_id, 0)
        if operation == 'add':
            handle._stock[item_id] = current + quantity
            return {'status': 'success', 'message': json.dumps({'added': quantity, 'item_id': item_id, 'total': handle._stock[item_id]})}
        else:
            if current < quantity:
                return {'status': 'error', 'message': f'Insufficient stock for {item_id}: available {current}'}
            handle._stock[item_id] = current - quantity
            return {'status': 'success', 'message': json.dumps({'removed': quantity, 'item_id': item_id, 'total': handle._stock[item_id]})}
# <<< handle
