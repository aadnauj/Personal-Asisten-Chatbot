import json

w = json.load(open('workflow.json'))
for k in ['pinData', 'meta', 'id', 'versionId', 'activeVersionId', 'shared', 'tags']:
    w.pop(k, None)
w.get('settings', {}).pop('errorWorkflow', None)

for n in w['nodes']:
    n.pop('credentials', None)
    n.pop('webhookId', None)
    p = n['parameters']
    for k in ['documentId', 'sheetName', 'calendar']:
        if k in p:
            p[k] = {'__rl': True, 'mode': 'list', 'value': ''}
    if n['type'] == 'n8n-nodes-base.if':
        for c in p['conditions']['conditions']:
            c['rightValue'] = 0

json.dump(w, open('template.json', 'w'), indent=2)
print('template.json jadi')
