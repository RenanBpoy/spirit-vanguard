// Bake a diffuse sky visibility coefficient per vertex using an equal-area
// Fibonacci lattice and orthographic shadow maps. No runtime ray casting.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
#include <cstdint>
using namespace std;
struct V{float x,y,z;};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
const int W=896;
int main(){
 int n,m;
 while(fread(&n,4,1,stdin)){
  fread(&m,4,1,stdin);
  vector<V> p(n),normal(n),proj(n);
  vector<unsigned> tri(m);
  fread(p.data(),12,n,stdin);fread(normal.data(),12,n,stdin);fread(tri.data(),4,m,stdin);
  vector<float> light(n),total(n),z(W*W);
  const int samples=112;
  for(int i=0;i<samples;i++){
   float v=2.f*(i+.5f)/samples-1.f,r=sqrt(1-v*v),a=2.39996323f*i,c=cos(a),s=sin(a);
   V view={r*c,v,r*s},right={-s,0,c},up={-v*c,r,-v*s};
   fill(z.begin(),z.end(),-9.f);
   for(int k=0;k<n;k++)proj[k]={W*.5f+dot(right,p[k])*117,W*.5f+dot(up,p[k])*117,dot(view,p[k])};
   for(int t=0;t<m;t+=3){
    V A=proj[tri[t]],B=proj[tri[t+1]],C=proj[tri[t+2]];
    int x0=max(0,int(ceil(min({A.x,B.x,C.x})))),x1=min(W-1,int(max({A.x,B.x,C.x})));
    int y0=max(0,int(ceil(min({A.y,B.y,C.y})))),y1=min(W-1,int(max({A.y,B.y,C.y})));
    float b=B.x-A.x,d=B.y-A.y,e=C.x-A.x,f=C.y-A.y,det=b*f-d*e;
    if(fabs(det)<.002)continue;
    const float inv=1.f/det;
    for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
     float u=((x-A.x)*f-(y-A.y)*e)*inv,v=((y-A.y)*b-(x-A.x)*d)*inv;
     if(u>=-.00001&&v>=-.00001&&u+v<=1.00001){
      float &h=z[x+W*y];
      h=max(h,A.z+u*(B.z-A.z)+v*(C.z-A.z));
     }
    }
   }
   for(int k=0;k<n;k++){
    auto a=proj[k];
    float w=.17f+fabs(dot(view,normal[k]));
    float delta=z[clamp(int(a.x+.5),0,W-1)+W*clamp(int(a.y+.5),0,W-1)]-a.z;
    total[k]+=w;
    light[k]+=w*clamp((.041f-delta)*45.f,0.f,1.f);
   }
  }
  vector<unsigned char> out(n);
  for(int k=0;k<n;k++)out[k]=clamp(int(255*light[k]/total[k]*1.91f+.5f),0,255);
  fwrite(&n,4,1,stdout);fwrite(out.data(),1,n,stdout);
 }
}
