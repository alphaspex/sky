import json
import uuid
import threading

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'order_data': 'dict'})
    ctx.outputs({'order_id': 'string', 'status': 'string'})
    ctx.data('orders.json')
    ctx.uses('json')
    ctx.uses('uuid')
    ctx.uses('threading')
# <<< declare_contract

# >>> handle
import json
import uuid
import threading

_lock = threading.Lock()

def handle(inputs):
    order_data = inputs.get('order_data')
    if order_data is None:
        return {'order_id': '', 'status': 'error: missing order_data'}
    if not isinstance(order_data, dict):
        return {'order_id': '', 'status': 'error: order_data must be a dict'}
    if 'customer_id' not in order_data:
        return {'order_id': '', 'status': 'error: missing required field customer_id'}
    if not isinstance(order_data['customer_id'], str):
        return {'order_id': '', 'status': 'error: customer_id must be a string'}
    if 'items' not in order_data:
        return {'order_id': '', 'status': 'error: missing required field items'}
    if not isinstance(order_data['items'], list):
        return {'order_id': '', 'status': 'error: items must be a list'}
    if len(order_data['items']) == 0:
        return {'order_id': '', 'status': 'error: items must be a non-empty list'}

    asset_id = 'orders.json'
    orders = []
    try:
        raw = inputs['_assets'][asset_id]
        if raw and raw.strip():
            orders = json.loads(raw)
            if not isinstance(orders, list):
                orders = []
    except (json.JSONDecodeError, TypeError):
        orders = []
    except KeyError:
        orders = []

    try:
        order_id = str(uuid.uuid4())
    except Exception as e:
        return {'order_id': '', 'status': f'error: uuid generation failed: {str(e)}'}

    order_record = {'order_id': order_id}
    order_record.update(order_data)

    with _lock:
        try:
            new_orders = list(orders)
            new_orders.append(order_record)
            new_raw = json.dumps(new_orders, indent=2)
            inputs['_assets'][asset_id] = new_raw
        except Exception as e:
            return {'order_id': '', 'status': f'error: persistence failed: {str(e)}'}

    return {'order_id': order_id, 'status': 'created'}
# <<< handle
