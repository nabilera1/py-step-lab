import sys, json, reprlib, io, contextlib, copy
from collections import deque

def run(request):
    data=json.loads(request)
    output=io.StringIO()
    steps=[]
    results=[]
    def short(v):
        if callable(v):
            return '함수 ' + getattr(v,'__name__','')
        return reprlib.repr(v) if len(str(v))>350 else repr(v)
    def trace(frame,event,arg):
        if frame.f_code.co_filename!='student':
            return None
        if event in ('line','return','exception') and len(steps)<1200:
            local={k:short(v) for k,v in frame.f_locals.items() if not k.startswith('__')}
            steps.append([frame.f_lineno,frame.f_code.co_name,local,event,short(arg) if event=='return' else (str(arg[1])[:200] if event=='exception' else ''),output.tell()])
        return trace
    try:
        code=compile(data['code'],'student','exec')
        for inputs,expected in data['tests']:
            scope={}
            with contextlib.redirect_stdout(output),contextlib.redirect_stderr(output):
                exec(code,scope)
                if not callable(scope.get('solution')):
                    raise ValueError('def solution(...) 함수 이름을 확인하세요.')
                try:
                    if data['trace']: sys.settrace(trace)
                    actual=scope['solution'](*copy.deepcopy(inputs))
                finally:
                    sys.settrace(None)
                results.append([type(actual)==type(expected) and actual==expected,short(actual),short(expected)])
        error=''
    except BaseException as e:
        sys.settrace(None)
        line=getattr(e,'lineno',None)
        t=e.__traceback__
        while t:
            if t.tb_frame.f_code.co_filename=='student': line=t.tb_lineno
            t=t.tb_next
        tip={'IndentationError':'들여쓰기를 공백 4칸 단위로 확인하세요.','SyntaxError':'괄호, 따옴표와 줄 끝 콜론을 확인하세요.','NameError':'변수의 철자와 값을 넣은 순서를 확인하세요.','IndexError':'마지막 위치는 길이보다 1 작습니다.','TypeError':'값의 종류와 함수 입력 개수를 확인하세요.','KeyError':'딕셔너리에 해당 키가 있는지 확인하세요.'}
        error=(str(line)+'행 · ' if line else '')+type(e).__name__+' '+str(e)[:250]+'\n'+tip.get(type(e).__name__,'')
    return json.dumps(dict(error=error,results=results,steps=steps,stdout=output.getvalue()[:4000]),ensure_ascii=False)
