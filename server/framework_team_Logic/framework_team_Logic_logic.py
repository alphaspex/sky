# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'action': 'string', 'order_data': 'dict?', 'order_id': 'string?'})
    ctx.outputs({})
    ctx.uses()
    ctx.data()
# <<< declare_contract

# >>> handle
def handle(inputs):
    if inputs is None:
        inputs = {}
    action = inputs.get('action')
    if not isinstance(action, str) or action == '':
        return {"error": "action is required and must be a non-empty string"}
    return {"status": "ok", "owner": "framework_team", "route": "POST /api/framework_team", "action": action}
# <<< handle
