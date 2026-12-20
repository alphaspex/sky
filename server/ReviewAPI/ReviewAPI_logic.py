import json

# >>> declare_contract
def declare_contract(ctx):
    ctx.inputs({'review_id': 'string?', 'product_id': 'string?', 'rating': 'int?', 'comment': 'string?', 'user_id': 'string?'})
    ctx.outputs({'status': 'string', 'review': 'dict'})
    ctx.uses('json')
# <<< declare_contract

# >>> handle
def handle(inputs):
    review_id = inputs.get('review_id')
    product_id = inputs.get('product_id')
    rating = inputs.get('rating')
    comment = inputs.get('comment')
    user_id = inputs.get('user_id')
    review = {
        'review_id': review_id,
        'product_id': product_id,
        'rating': rating,
        'comment': comment,
        'user_id': user_id
    }
    return {'status': 'ok', 'review': review}
# <<< handle
