import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({
        'route_id': 'string',
        'item_id': 'string',
        'quantity': 'int',
        'operation': 'string'
    })
    ctx.outputs({
        'status': 'string',
        'item_id': 'string',
        'stock_level': 'int',
        'message': 'string'
    })
    ctx.uses('json')
    ctx.data('inventory')
# <<< declare_contract

# >>> handle
def handle(inputs):
    route_id = inputs.get('route_id')
    item_id = inputs.get('item_id')
    quantity = inputs.get('quantity', 0)
    operation = inputs.get('operation', 'set')

    if route_id != 'inventory-001':
        return {'status': 'error', 'message': 'Invalid route_id'}

    if not item_id:
        return {'status': 'error', 'message': 'item_id is required'}

    if operation not in ('add', 'subtract', 'set'):
        return {'status': 'error', 'message': 'Invalid operation'}

    if not isinstance(quantity, int) or quantity < 0:
        return {'status': 'error', 'message': 'quantity must be a non-negative integer'}

    inventory = inputs.get('_assets', {}).get('inventory', {})

    if operation == 'add':
        current = inventory.get(item_id, 0)
        inventory[item_id] = current + quantity
    elif operation == 'subtract':
        current = inventory.get(item_id, 0)
        inventory[item_id] = max(0, current - quantity)
    else:
        inventory[item_id] = quantity

    return {
        'status': 'success',
        'item_id': item_id,
        'stock_level': inventory[item_id],
        'message': f'Stock updated for {item_id}'
    }
# <<< handle
