import json,re
from collections import Counter
P=json.load(open('papers.json'))
def cls(q):
    t=q['q'].lower(); full=(q['head']+' '+q['q']).lower()
    if re.search(r'quotation',t) and q['m']>=3 and re.search(r'tick|do you think|agree',full): return 'opinion'
    if re.search(r'summary|summarise',t): return 'summary'
    if re.search(r'tick\s*\(',t): return 'tick'
    if re.search(r'which means|meaning of|what does .{0,40}\bmean\b|closest in meaning|give one word|give a word|give two words|which word',t): return 'vocab'
    if re.search(r'link(s)? back|refer(s)? back|what information do the following|what (does|do) .{0,30} refer to|\blink\b',t): return 'cohesion'
    if re.search(r'number in each box|draw lines|match the|complete the (table|fact file)|put .* in order',t): return 'structure'
    if re.search(r'quotation|phrase that|give a phrase|give one phrase|three-word phrase',t): return 'evidence'
    if re.search(r'punctuation|colon|dash|semi-?colon|brackets|exclamation|ellipsis|question mark|short sentence|long(er)? sentence|short paragraph|simile|metaphor|technique|personification|alliteration|repetition|tense|formal|informal|why (has|does|did|might) the writer|writer.s use|writer use|the effect|purpose of|why .{0,40} (word|words|phrase)|compare|contrast|flashback|clauses|italics|list',t): return 'craft'
    if re.search(r'explain|why|suggest|how (does|do|did) .{0,60}(feel|react)|what does .{0,60} tell|what impression|in your own words|how .{0,30} show',t): return 'infer'
    return 'retrieve'
c=Counter()
for p in P:
    for q in p['qs']:
        q['sk']=cls(q);c[q['sk']]+=1
print(c)
import sys
for k in sys.argv[1:] if len(sys.argv)>1 else []:
    print('==',k)
    for p in P:
        for q in p['qs']:
            if q['sk']==k: print(p['id'],q['id'],q['m'],q['q'].replace('\n',' ')[:130])
json.dump(P,open('papers.json','w'),ensure_ascii=False)
