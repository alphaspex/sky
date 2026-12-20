import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'route_id': 'string', 'action': 'string', 'item_id': 'string?', 'quantity': 'int?'})
    ctx.outputs({'status': 'string', 'cart': 'list', 'message': 'string?'})
    ctx.uses('json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    route_id = inputs.get('route_id')
    action = inputs.get('action')
    item_id = inputs.get('item_id')
    quantity = inputs.get('quantity', 1)
    cart = inputs.get('_cart', [])
    if route_id != 'cart-001':
        return {'status': 'error', 'cart': cart, 'message': 'Invalid route_id'}
    if action == 'add':
        cart.append({'item_id': item_id, 'quantity': quantity})
        return {'status': 'ok', 'cart': cart, 'message': 'Item added'}
    elif action == 'remove':
        cart = [item for item in cart if item.get('item_id') != item_id]
        return {'status': 'ok', 'cart': cart, 'message': 'Item removed'}
    elif action == 'view':
        return {'status': 'ok', 'cart': cart, 'message': 'Cart retrieved'}
    else:
        return {'status': 'error', 'cart': cart, 'message': 'Unknown action'}
# <<< handle
