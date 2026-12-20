# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({})
    ctx.outputs({})
    ctx.uses()
    ctx.data()
# <<< declare_contract

# >>> handle
def handle(inputs):
    return {"status": "ok", "owner": "framework_team", "route": "POST /api/framework_team"}
# <<< handle
