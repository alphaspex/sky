import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'route_id': 'string'})
    ctx.outputs({'products': 'list'})
    ctx.uses('json')
    ctx.data('product_catalog')
# <<< declare_contract

# >>> handle
def handle(inputs):
    route_id = inputs.get('route_id')
    if route_id != 'product-001':
        return {'products': []}
    catalog = inputs['_assets']['product_catalog']
    return {'products': catalog}
# <<< handle
