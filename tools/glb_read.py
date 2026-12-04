"""Read a GLB packed by pack_glb.py and return world-space triangle vertices per named part (handles node TRS, quantization, instancing)."""
import json,struct,os,numpy as np
CT={5126:'f4',5123:'u2',5125:'u4',5120:'i1',5122:'i2',5121:'u1'};N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(p):
    b=open(p,'rb').read(); jl=struct.unpack('<I',b[12:16])[0]; g=json.loads(b[20:20+jl]); bufs=[]
    for bf in g['buffers']:
        if 'uri' in bf: bufs.append(open(os.path.join(os.path.dirname(p),bf['uri']),'rb').read())
        else: o=20+jl; cl=struct.unpack('<I',b[o:o+4])[0]; bufs.append(b[o+8:o+8+cl])
    def acc(i):
        a=g['accessors'][i]; v=g['bufferViews'][a['bufferView']]; d=bufs[v['buffer']]
        off=v.get('byteOffset',0)+a.get('byteOffset',0); n=N[a['type']]; dt=np.dtype(CT[a['componentType']])
        st=v.get('byteStride',dt.itemsize*n)
        arr=np.array(np.ndarray((a['count'],n),dtype=dt,buffer=d,offset=off,strides=(st,dt.itemsize))).astype(float)
        if a.get('normalized'):
            arr/= {5120:127,5122:32767,5121:255,5123:65535}[a['componentType']]
        return arr
    return g,acc
def trs(nd):
    if 'matrix' in nd: return np.array(nd['matrix']).reshape(4,4).T
    t=nd.get('translation',[0,0,0]); r=nd.get('rotation',[0,0,0,1]); s=nd.get('scale',[1,1,1])
    x,y,z,w=r
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    M=np.eye(4); M[:3,:3]=R*np.array(s); M[:3,3]=t; return M
def parts(p):
    g,acc=load(p); out=[]
    def walk(ni,M,name):
        nd=g['nodes'][ni]; M=M@trs(nd); ex=nd.get('extras') if isinstance(nd.get('extras'),dict) else {}
        nm=ex.get('name',name)
        if ex.get('edge'): return
        if 'mesh' in nd:
            mats=[np.eye(4)]
            ex=nd.get('extensions',{}).get('EXT_mesh_gpu_instancing')
            if ex:
                A=ex['attributes']; n=g['accessors'][A['TRANSLATION']]['count']
                T=acc(A['TRANSLATION']) if 'TRANSLATION' in A else np.zeros((n,3))
                Rq=acc(A['ROTATION']) if 'ROTATION' in A else np.tile([0,0,0,1.],(n,1))
                S=acc(A['SCALE']) if 'SCALE' in A else np.ones((n,3))
                mats=[trs({'translation':T[i].tolist(),'rotation':Rq[i].tolist(),'scale':S[i].tolist()}) for i in range(n)]
            for pr in g['meshes'][nd['mesh']]['primitives']:
                if pr.get('mode',4)!=4: continue
                P=acc(pr['attributes']['POSITION']); I=acc(pr['indices']).astype(int).ravel() if 'indices' in pr else np.arange(len(P))
                for im in mats:
                    W=(M@im@np.c_[P,np.ones(len(P))].T).T[:,:3]
                    out.append((nm,W,I,pr.get('material')))
        for c in nd.get('children',[]): walk(c,M,nm)
    for r in g['scenes'][g.get('scene',0)]['nodes']: walk(r,np.eye(4),None)
    return g,out
