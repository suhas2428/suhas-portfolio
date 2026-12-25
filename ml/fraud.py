import numpy as np,pandas as pd,json
from sklearn.ensemble import GradientBoostingClassifier,IsolationForest
from sklearn.metrics import precision_score,recall_score,accuracy_score,roc_auc_score,average_precision_score
from sklearn.model_selection import train_test_split
R=np.random.default_rng(24)
N=60000
CH=['Chip','Contactless','Swipe','Online']
def make(n,fr):
    f=R.random(n)<fr
    avg=np.exp(R.normal(6.9,.55,n))                       # cardholder's usual spend, rupees
    amt=avg*np.exp(R.normal(-.15,.75,n))
    hour=np.clip(R.normal(15.5,4.2,n),0,23.99)
    dist=np.where(R.random(n)<.9,R.exponential(9,n),R.exponential(420,n))
    gap=R.exponential(900,n)+2                              # minutes since last use
    v=R.poisson(.35,n)                                      # uses in the last hour
    ch=R.choice(4,n,p=[.27,.33,.05,.35]); newdev=(R.random(n)<.06).astype(int); newmer=(R.random(n)<.28).astype(int); abroad=(R.random(n)<.02).astype(int)
    kind=np.where(f,R.choice(3,n,p=[.38,.36,.26])+1,0)
    # 1 card testing, 2 account takeover, 3 cloned card
    m=kind==1;k=m.sum(); amt[m]=np.exp(R.normal(4.2,.8,k)); v[m]=R.poisson(4.5,k); gap[m]=R.exponential(7,k)+.3; ch[m]=3; newmer[m]=R.random(k)<.85; newdev[m]=R.random(k)<.6; hour[m]=R.uniform(0,24,k)
    m=kind==2;k=m.sum(); amt[m]=avg[m]*np.exp(R.normal(1.55,.6,k)); ch[m]=R.choice([3,1],k,p=[.9,.1]); newdev[m]=R.random(k)<.82; newmer[m]=R.random(k)<.8; hour[m]=(R.normal(1.5,3.2,k))%24; abroad[m]=R.random(k)<.22
    m=kind==3;k=m.sum(); amt[m]=avg[m]*np.exp(R.normal(1.05,.65,k)); ch[m]=R.choice([2,1,0],k,p=[.72,.2,.08]); dist[m]=R.exponential(800,k)+60; gap[m]=R.exponential(70,k)+1; abroad[m]=R.random(k)<.35; newmer[m]=R.random(k)<.9
    d=pd.DataFrame(dict(amount=amt.round(0).clip(5),ratio=(amt/avg),hour=hour,dist=dist,gap=gap,velocity=v,swipe=(ch==2)*1,online=(ch==3)*1,newdev=newdev,newmer=newmer,abroad=abroad))
    d.loc[d.online==1,'dist']=0 
    d=d.round({'ratio':2,'hour':2,'dist':1,'gap':1})
    return d,f.astype(int),ch,kind
X,y,ch,kind=make(N,.02)
itr,ite=train_test_split(np.arange(N),test_size=.3,stratify=y,random_state=1)
Xt,yt=X.iloc[itr],y[itr]; Xe,ye=X.iloc[ite],y[ite]
g=GradientBoostingClassifier(n_estimators=90,max_depth=3,learning_rate=.12,subsample=.7,min_samples_leaf=20,random_state=2).fit(Xt.values,yt)
p=g.predict_proba(Xe.values)[:,1]
iso=IsolationForest(n_estimators=50,max_samples=128,random_state=3).fit(Xt[yt==0].values)
an=-iso.score_samples(Xe.values)
print('auc',roc_auc_score(ye,p),'ap',average_precision_score(ye,p),'iso auc',roc_auc_score(ye,an))
for t in (.2,.35,.5,.7): 
    q=p>=t; print(t,'acc',accuracy_score(ye,q),'prec',precision_score(ye,q),'rec',recall_score(ye,q),'fp',((q==1)&(ye==0)).sum())
print('always-safe acc',1-ye.mean())
r4=lambda a:[round(float(v),4) for v in a]
def tree(t): return [t.feature.tolist(),r4(t.threshold),t.children_left.tolist(),t.children_right.tolist()]
from math import log
gb=dict(init=float(log(yt.mean()/(1-yt.mean()))),lr=.12,trees=[tree(e[0].tree_)+[r4(e[0].tree_.value[:,0,0])] for e in g.estimators_])
def c(n): 
    return 0 if n<=1 else 1 if n==2 else 2*(np.log(n-1)+0.5772156649)-2*(n-1)/n
isot=[]
for e in iso.estimators_:
    t=e.tree_; dep=np.zeros(t.node_count)
    for i in range(t.node_count):
        for k in (t.children_left[i],t.children_right[i]):
            if k>0: dep[k]=dep[i]+1
    isot.append(tree(t)+[r4([dep[i]+c(t.n_node_samples[i]) for i in range(t.node_count)])])
isoj=dict(c=float(c(128)),trees=isot,p50=float(np.median(an)),p99=float(np.quantile(an[ye==0],.99)))
bins=100; H=[np.histogram(p[ye==k],bins,(0,1))[0].tolist() for k in (0,1)]
# replay set, drawn only from held-out rows; fraud over-sampled so there is something to watch
fi=np.where(ye==1)[0]; ni=np.where(ye==0)[0]
pick=np.concatenate([R.choice(fi,60,replace=False),R.choice(ni,660,replace=False)]); R.shuffle(pick)
rows=[]
for i in pick:
    r=Xe.iloc[i]; rows.append([float(v) for v in r.values]+[int(ch[ite][i]),int(ye[i]),int(kind[ite][i])])
rows=[[int(v) if float(v).is_integer() else v for v in r] for r in rows]
med=Xt[yt==0].median().to_dict()
out=json.dumps(dict(features=list(X.columns),median=med,gb=gb,iso=isoj,hist=H,n=int(len(ye)),fraud=int(ye.sum()),amtFraud=float(Xe.amount[ye==1].median()),auc=float(roc_auc_score(ye,p)),rows=rows,check=[r4(p[pick[:5]]),r4(an[pick[:5]])]),separators=(',',':'))
open('fraud/model.js','w').write('window.MODEL='+out+';\n')
