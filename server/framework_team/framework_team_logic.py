# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'order_id': 'string?', 'order_data': 'dict?', 'action': 'string?'})
    ctx.outputs({'status': 'string', 'durability': 'string', 'orders': 'list?', 'error': 'string?'})
    ctx.data('orders.json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    _assets = inputs.get('_assets')
    if not isinstance(_assets, dict):
        return {'status': 'error', 'durability': 'unknown', 'error': "inputs['_assets'] missing or not a dict"}

    orders_asset = _assets.get('orders.json')
    if orders_asset is None:
        return {'status': 'error', 'durability': 'unknown', 'error': "Asset 'orders.json' not found in inputs['_assets']"}

    action = inputs.get('action', 'read')
    order_id = inputs.get('order_id')
    order_data = inputs.get('order_data')

    # Attempt explicit asset write API if exposed by the framework
    write_api = getattr(orders_asset, 'write', None)
    if write_api and callable(write_api):
        try:
            if action == 'write' and order_id is not None and order_data is not None:
                orders_asset.write({order_id: order_data})
                durability = 'explicit_api_written'
            elif action == 'write':
                return {'status': 'error', 'durability': 'unknown', 'error': 'order_id and order_data required for write action'}
            else:
                durability = 'explicit_api_available'
        except Exception as e:
            return {'status': 'error', 'durability': 'failed', 'error': f'Explicit asset write API failed: {str(e)}'}
    else:
        durability = 'no_explicit_api'

    # Re-read orders.json to confirm persistence
    try:
        orders = orders_asset.read() if hasattr(orders_asset, 'read') and callable(orders_asset.read) else orders_asset
        if isinstance(orders, dict):
            orders_list = list(orders.items())
        elif isinstance(orders, list):
            orders_list = orders
        else:
            orders_list = [orders]
    except Exception as e:
        return {'status': 'error', 'durability': durability, 'error': f'Failed to re-read orders.json: {str(e)}'}

    return {'status': 'ok', 'durability': durability, 'orders': orders_list}
# <<< handle
