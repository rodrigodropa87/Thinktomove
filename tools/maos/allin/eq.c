#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
static uint64_t s=88172645463325252ULL;static inline uint32_t rn(uint32_t n){s^=s<<13;s^=s>>7;s^=s<<17;return ((s>>32)*n)>>32;}
static int st(int m){m|=(m>>12)&1? 0:0;int w=(m<<1)|((m>>12)&1);for(int h=9;h>=0;h--)if(((w>>h)&31)==31)return h+1;return 0;}
static int ev(const int*c){int r[13]={0},su[4]={0},sm[4]={0},m=0;for(int i=0;i<7;i++){int k=c[i]>>2,t=c[i]&3;r[k]++;su[t]++;sm[t]|=1<<k;m|=1<<k;}
 int fl=-1;for(int t=0;t<4;t++)if(su[t]>4)fl=t;if(fl>=0){int x=st(sm[fl]);if(x)return 8<<20|x;}
 int q=-1,t1=-1,t2=-1,p1=-1,p2=-1;for(int k=12;k>=0;k--){if(r[k]==4&&q<0)q=k;else if(r[k]==3){if(t1<0)t1=k;else if(t2<0)t2=k;}else if(r[k]==2){if(p1<0)p1=k;else if(p2<0)p2=k;}}
 #define TOP(ex,n) ({int o=0,l=n;for(int k=12;k>=0&&l;k--)if(r[k]&&!((ex)>>k&1)){o=o<<4|k;l--;}o;})
 if(q>=0)return 7<<20|q<<4|TOP(1<<q,1);
 if(t1>=0&&(t2>=0||p1>=0))return 6<<20|t1<<4|(t2>p1?t2:p1);
 if(fl>=0){int o=0,l=5;for(int k=12;k>=0&&l;k--)if(sm[fl]>>k&1){o=o<<4|k;l--;}return 5<<20|o;}
 int x=st(m);if(x)return 4<<20|x;
 if(t1>=0)return 3<<20|t1<<8|TOP(1<<t1,2);
 if(p1>=0&&p2>=0)return 2<<20|p1<<8|p2<<4|TOP(1<<p1|1<<p2,1);
 if(p1>=0)return 1<<20|p1<<12|TOP(1<<p1,3);
 return TOP(0,5);}
int H[169][12][2],N[169];
int main(){int n=0;for(int a=12;a>=0;a--)for(int b=a;b>=0;b--)for(int su=(a==b?0:1);su>=0;su--){int k=0;for(int x=0;x<4;x++)for(int y=0;y<4;y++){if(a==b?x<y:(su?x==y:x!=y)){H[n][k][0]=a*4+x;H[n][k][1]=b*4+y;k++;}}N[n++]=k;}
 fprintf(stderr,"%d\n",n);
 for(int i=0;i<169;i++)for(int j=0;j<=i;j++){int M=24000,ok=0;double w=0;int comp=0;for(int a=0;a<N[i];a++)for(int b=0;b<N[j];b++){int*p=H[i][a],*q=H[j][b];if(p[0]!=q[0]&&p[0]!=q[1]&&p[1]!=q[0]&&p[1]!=q[1])comp++;}
  while(ok<M){int*p=H[i][rn(N[i])],*q=H[j][rn(N[j])];if(p[0]==q[0]||p[0]==q[1]||p[1]==q[0]||p[1]==q[1])continue;uint64_t u=1ULL<<p[0]|1ULL<<p[1]|1ULL<<q[0]|1ULL<<q[1];int A[7],B[7];for(int k=0;k<5;k++){int c;do c=rn(52);while(u>>c&1);u|=1ULL<<c;A[k]=B[k]=c;}A[5]=p[0];A[6]=p[1];B[5]=q[0];B[6]=q[1];int x=ev(A),y=ev(B);w+=x>y?1:x==y?.5:0;ok++;}
  printf("%d %d %.4f %d\n",i,j,w/M,comp);}
}
