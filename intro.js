// SECURITY · The grid is sampled from Natural Earth land polygons, without borders.
// Each bit marks land at a spherical sample point. No map or font requests leave the site.
(() => {
  'use strict';
  const masks={"dense":"AAAAAAAAAAAAAAAYAAAA2AEAAADwXwAAAACg/gAAAQAAv38gAAgAACjyHwgACAAAUAX+AQACDgAAgHjwBwAQ+AAAADB58A8AAPATAAAAvhn8AwAg8v8YwPc/NnyA//93AQDAH/yAJx79A+AA+P//H3kAQFfzAf4/8NIAAACABwAQoTzw/wcoIAAAAAAcAACA04Hff0AAAAAAAAAGAABA4YMf/xEAAAAAAAAA/P//YxweMID3/f//////H/j//z+CwAEA8P7///////8f+P//f+AABgDA9////////+sAv/7/P+AABACAX////////48BwAH//wOeAAAA4PP//////3/IAAAG/P8f8AcAAAgY/v//////DzgAQAH6/3/wBwAAEDT///////8f4AAAAMD//w//AAAABML///////8PYAAAAAD//3//BwAALNj/////////AwYABADA//+//wcAAHT+/////////z8QEAAAAPj///9/AABA7v//////////BwgAAAAA9P///78AAADE//////////+/AAAAAAAA////f3AAAAD4//////////9/AAAAAAAA9P///8cBAADw////////////DwAAAAAAAPz///8HAgAAwP//7e///////z8AAAAAAADg/////wEAAADw/7/9+P//////BwQAAAAAAOD///+/AAAAAOCff+Dz//////8/AgAAAAAAAP7///8DAAAAwL/MH/D5//////8fBwAAAAAAAPz///8HAAAAAP5ofASP//////8fAAAAAAAAAID///9/AAAAAIAfYpf/x/////9/HwgAAAAAAAAA////fwAAAAAAPwiZ/x///////2uAAAAAAAAAAOD///8LAAAAAMAPQOD/j///////cEAAAAAAAAAAwP///w8AAAAAAB2QUP9//v////8/BgMAAAAAAAAA+P///wEAAAAAAPAHAPD///////8PgwMAAAAAAAAA8P///wEAAAAAAP4fAMD///////8/yAYAAAAAAAAAAPz//w8AAAAAAOD/AwD4////////H3IAAAAAAAAAAAD8//8HAAAAAADg/z8G+P///////38AAAAAAAAAAAAAoP//PwAAAAAAAP//5/f/////////HwAAAAAAAAAAAADQ/38IAAAAAACA///////9//////8/AAAAAAAAAAAAAAD/B2AAAAAAAAD+/////8////////8BAAAAAAAAAAAAAMh/AAwAAAAAAOD///9//uP//////38AAAAAAAAAAAAAANB/AAgAAAAAAPD//////A///////38AAAAAAAAAAAAAAID+AQAAAAAAAID/////z/8I8P////8XAAAAAAAAAAAAAACQPwAAAAAAAAD4//////P/B/j/////BAAAAAAAAAAAAAAAgB8ABQAAAAAA+P/////n/x/g/+//PwAAAAAAAAAAAAAAAAB+YEAAAAAAAOD/////P/9/AP0f/k8AAAAAAAAAAAAAAAAAwA8GGAAAAAAA/P/////P/w+A/4P/EQAAAAAAAAAAAAAAAADghwPAAQAAAAD+/////8f/A4D/gP8MAAAAAAAAAAAAAAAAAID/AwAAAAAAAPz/////H/8DAP8A/gNgAAAAAAAAAAAAAAAAAPAPAAACAAAA4P//////8QcA8AewfwACAAAAAAAAAAAAAAAAAOAfAAAAAAAA/P////9//gAAfADgP0AAAAAAAAAAAAAAAAAAAOAHAAAAAAAA//////9/DwAAHgDwH8ABAAAAAAAAAAAAAAAAAIADAAAAAAAA////////AQAAPADgH0ABAAAAAAAAAAAAAAAAAAAMEAAAAAAA+P//////gwAAcAAAfAACAAAAAAAAAAAAAAAAAAAwcG8AAAAAwP///////wcAgAMA4gBgAAAAAAAAAAAAAAAAAAAAsv8HAAAAAPz//////z8AAFgAIAQAAAAAAAAAAAAAAAAAAAAAgPz/AQAAAID///////8DAAAMIAYA4AAAAAAAAAAAAAAAAAAAAAD//wAAAADA//////9/AAAAAwACQBAAAAAAAAAAAAAAAAAAAADA//8DAAAAwB/8////HwAAAAAAA3AAAAAAAAAAAAAAAAAAAAAA4P//AwAAAAAA8P///w8AAAAAmAEcAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAPD///8DAAAAALABHgAAAAAAAAAAAAAAAAAAAAD4//8HAAAAAADw////AQAAAADggh8AAAAAAAAAAAAAAAAAAAAA/P//AwAAAAAA8P///wAAAAAA4MGfIwAAAAAAAAAAAAAAAAAAAPz//w8AAAAAAPj//38AAAAAAMDBHwADAAAAAAAAAAAAAAAAAAD8//9zAAAAAADw//8/AAAAAACAw88MIgAAAAAAAAAAAAAAAAAA/P///wcAAAAA4P//HwAAAAAAwBdPYfYBAQAAAAAAAAAAAAAAAP7///8PAAAAAOD//w8AAAAAAAADgAD8AwAAAAAAAAAAAAAAAAD/////PwAAAADg//8DAAAAAAAAARAA8GMAAAAAAAAAAAAAAAAA/////w8AAAAA+P//AQAAAAAAgAsAQPwDAAAAAAAAAAAAAAAAwP////8DAAAAAP7/fwAAAAAAAAAPAIBvAAAAAAAAAAAAAAAAAPj///8/AAAAAMD//wcAAAAAAAAAAAFgDCAAAAAAAAAAAAAAAID/////AQAAAAD+/38AAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAD4////BwAAAADw//8DAAAAAAAAAAAECAAAAAAAAAAAAAAAAADg////BwAAAADg//8HAAAAAAAAAAD4MAAAAAACAAAAAAAAAADA////BwAAAADw//8HAgAAAAAAAAD8GAAAAAAAAAAAAAAAAADg////AwAAAAD4///BAQAAAAAAAPAfDgAgAAAAAAAAAAAAAADw//9/AAAAAID//x8eAAAAAAAAAP/nAQAACAAAAAAAAAAAAAD+//8DAAAAAPz/P/gAAAAAAAAA/v8HAAAQAAAAAAAAAAAAAPj//wcAAAAA8P8/8AAAAAAAAAD+/w8AIAAAAAAAAAAAAAAA+P//AwAAAAD4/w94IAAAAAAA4P//DwAAAAAAAAAAAAAAAAD//38AAAAAAP7/gQcBAAAAAID///8AEAAAAAAAAAAAAAAA+P//AQAAAAD4/wceAAAAAACA////BwAAAAAAAAAAAAAAAPj/PwAAAAAA+P8HDgAAAAAAwP///wMAAAAAAAAAAAAAAAD8/wMAAAAAAP7/gAEAAAAAAPj///8AAAAAAAAAAAAAAADg/x8AAAAAAPD/AQAAAAAAAOD///8DAAAAAAAAAAAAAADA/z8AAAAAAOD/AQAAAAAAAOD///8BAAAAAAAAAAAAAADw/w8AAAAAAPg/AAAAAAAAAPz//z8AAAAAAAAAAAAAAID/PwAAAAAAwP8AAAAAAAAA8P//fwAAAAAAAAAAAAAAwP8fAAAAAADgPwAAAAAAAAD8//8fAAAAAAAAAAAAAAD4/wEAAAAAAPwBAAAAAAAA4B/8fwAAAAAAAAAAAAAA8P8BAAAAAAD8AAAAAAAAAOAH/B8AAAAAAAAAAAAAAPw3AAAAAAAAAAAAAAAAAAAGgP8AAAAAAAAAAAAAAPA/AAAAAAAAAAAAAAAAAAAAgP4AAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAwA8AEAAAAAAAAAAA4H8AAAAAAAAAAAAAAAAAAAAABwBgAAAAAAAAAADwBwAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAwB8AAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAMADAAAAAAAAAAAAAAAAAAAAGAAIAAAAAAAAAIAfAAAAAAAAAAAAAAAAAAAACAAMAAAAAAAAAMAPAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAOAAAAAAAAACABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEEAAAAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAgAQGAAAAAAAAAAAAAB7w/38AAAAAABAAAADyj///DwAAAAAgAAAQ/uf//x8AAAAABwD5/9////8AAIDAAeD//////wMAAtcB+P////8fAHD8B/D/////D8D/P8D/////D+j/A/z///8f8P8l/////wH/Q/7//x/wv/j//w/+j///P/z///8BAAAAAAAAAAAA","fine":"AAAAADQAAHyAAPAfAQFA9wOIAYAAHwA4AIA7PgDCX4DTOx4w9P+HAdQc/2EAAAABAGbMBwEAAAD/f4gBsP/////4/8dgAOz////vYPg/DADA+f///wsA+D88ACDy////wwAA/j8fAJD4////gwEA4P/7A4Dy/////0MAAOD//wEA9P////8fAAAA+P+/AAD+/////z8AAAD4/y8CAPj//////wEAAAD+/y8AAHhf9////wEAAAD4/z8AAPDo4f7//z8BAAAA/P8fAABw0P35//8/AAAAAOD/fwAAgAfon///f4QAAAAA8P8/AAAAcMD/////mQEAAACA//8AAADwB+D///8/GAAAAACA/z8AAAD4j+D///9/CAAAAAAA+s8AAADg////////AwAAAAAAAD8QAAAA/P//7////wMAAAAAAAA+IAAAAPz/fx////8HAAAAAAAA6AEAAADg///3D/7/fwEAAAAAAAB4UAAAAPz///sf/vsPAAAAAAAAAPAMAAAA8P//7x/w4xcAAAAAAAAAAD8gAACA////foAPfiAAAAAAAAAAQA8AAAD4//+/B+AAHwQAAAAAAAAAAAcAAAD8//9fAHCADwAAAAAAAAAAAIIAAAD8//8fAmAAHAAAAAAAAAAAAKg/AADg////B4AAAgAAAAAAAAAAAAD/AwAA////HwAIAIACAAAAAAAAAADwfwAA8Pj//wAAQIMDAAAAAAAAAACA/w8AAAD+/wMAABwMAAAAAAAAAAAA/P8AAADg/x8AAIDxCQAAAAAAAAAA4P83AAAA//8AAAAwbwwAAAAAAAAAAPz/HwAA4P8HAAAA7rAOAQAAAAAAAOD//wcAAP4/AAAAIBDgCQAAAAAAAAD+/z8AAOD/AQAAAA4ADwAAAAAAAADw//8AAID/DwAAAAACQBAAAAAAAADA//8BAAD+HwAAAAAAIAQABAAAAACA//8AAAD/HwIAAACAEwAAAAAAAACA/38AAMD/zwAAAAD8DAAAAAAAAADA/w8AAPh/HAAAAMD/AQAAAAAAAAD+fwAAgP9hAAAAgP8PAAAAAAAAAPj/AAAA/2MAAADg/w8AAAAAAAAA/A8AAID/EAAAAPz/BwAAAAAAAMB/AAAA/AMAAADw/z8AAAAAAACA/wAAAPAHAAAA4P8/AAAAAAAAwD8AAAD8AAAAAPz/AwAAAAAAAP4AAADgAQAAAPD4BwAAAAAAAP4AAAAAAAAAAAj0AQAAAAAA4AcAAAAAAAAAAIAHAAAAAADABwAAAAAAAAAAQAAEAAAAAHwAAAAAAAAAAAAAEAAAAAAwAAAAAAAAAAAAAQIAAAAABwAAAAAAAAAAAAQAAAAABwAAAAAAAAAAAAAAAAA4AAAAAAABAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAABAAAAgAAAAAAAAAMDz/wAAgAEAv/8fAAAC/u//D7AP/P//g//g///DP/3/Hz/+//D9fwAAAAA="};
  const {sin,cos,PI,round,min,max,sqrt}=Math;
  const tau=PI*2,rad=PI/180;
  const root=document.documentElement;
  const pointCache=new Map();
  const clamp=x=>min(1,max(0,x));
  function fade(t,start,end){
    const k=clamp((t-start)/(end-start));
    return k*k*(3-2*k);
  }
  function points(dense){
    if(pointCache.has(dense))return pointCache.get(dense);
    const rows=dense?148:86, data=atob(dense?masks.dense:masks.fine);
    const p=[];
    let bit=0;
    for(let i=0;i<rows;i++){
      const lat=PI/2-(i+.5)*PI/rows, cy=cos(lat);
      const count=max(1,round(2*rows*cy));
      for(let j=0;j<count;j++,bit++){
        if(!(data.charCodeAt(bit>>3)&(1<<(bit&7))))continue;
        const lon=(j+.5)*tau/count-PI;
        p.push(cy*sin(lon),sin(lat),cy*cos(lon));
      }
    }
    const array=Float32Array.from(p);
    pointCache.set(dense,array);
    return array;
  }
  function projection(longitude,tilt){
    const c=cos(longitude),s=sin(longitude),u=cos(tilt),v=sin(tilt);
    return (lon,lat)=>{
      const a=cos(lat)*sin(lon),b=sin(lat),d=cos(lat)*cos(lon);
      const z=a*s+d*c;
      return [a*c-d*s,v*z-u*b,v*b+u*z];
    };
  }
  function line(g,colour,width,alpha,dash=[]){
    g.strokeStyle=colour;g.globalAlpha=clamp(alpha);g.lineWidth=width;g.setLineDash(dash);g.stroke();
    g.setLineDash([]);
  }
  function disc(g,x,y,r,colour,alpha=1){
    g.beginPath();g.arc(x,y,r,0,tau);
    g.globalAlpha=clamp(alpha);g.fillStyle=colour;g.fill();
  }
  function ring(g,x,y,r,colour,width,alpha,begin=0,end=tau,dash=[]){
    g.beginPath();g.arc(x,y,r,begin,end);line(g,colour,width,alpha,dash);
  }
  function glow(g,x,y,r,colour,strength){
    const z=g.createRadialGradient(x,y,0,x,y,r);
    z.addColorStop(0,colour);z.addColorStop(1,'rgba(4,15,29,0)');
    g.fillStyle=z;g.globalAlpha=clamp(strength);g.fillRect(x-r,y-r,r*2,r*2);
  }
  function globe(g,r,t,film,dark){
    const turns=film?(50+46*(1-Math.exp(-t/1130))):83;
    const a=turns*rad,b=22*rad;
    const project=projection(a,b);
    const ink=dark?'#a1cae9':'#274b70',grid=dark?'#95c5ea':'#3d5f82';
    const gold=dark?'#f3cc83':'#af7732',p=points(film);
    const appear=film?fade(t,-80,430):1;
    const attention=film?appear*(1-.61*fade(t,780,1910)):1;
    const u=cos(a),v=sin(a),m=cos(b),n=sin(b);
    g.save();
    const atmosphere=g.createRadialGradient(-r*.26,-r*.3,r*.06,0,0,r);
    atmosphere.addColorStop(0,dark?'#102d4d':'#f6fbff');
    atmosphere.addColorStop(.75,dark?'#0a1c33':'#e5eff7');
    atmosphere.addColorStop(1,dark?'#295679':'#adc9df');
    disc(g,0,0,r,atmosphere,attention*(film? .7:.32));
    // Meridians and parallels are clipped to the visible hemisphere.
    g.beginPath();
    const trace=(x,y)=>{
      let last=false;
      for(let i=0;i<=100;i++){
        const point=project(x===null?i*tau/100:x,y===null?-PI/2+i*PI/100:y);
        if(point[2]<0){last=false;continue;}
        if(!last)g.moveTo(point[0]*r,point[1]*r);
        else g.lineTo(point[0]*r,point[1]*r);
        last=true;
      }
    };
    for(let i=0;i<24;i++)trace(i*PI/12,null);
    for(let i=-5;i<=5;i++)trace(null,i*PI/12);
    line(g,grid,film? .66:.55,attention*(film? .29:.35));
    const dot=film?max(.85,r*.00575):r*.0102;
    const bands=[new Path2D(),new Path2D(),new Path2D()];
    for(let i=0;i<p.length;i+=3){
      const z=p[i]*v+p[i+2]*u,depth=p[i+1]*n+z*m;
      if(depth<=0)continue;
      const x=r*(p[i]*u-p[i+2]*v),y=r*(n*z-m*p[i+1]);
      const radius=dot*(.61+.46*sqrt(depth));
      const dots=bands[depth<.25?0:depth<.7?1:2];
      dots.moveTo(x+radius,y);dots.arc(x,y,radius,0,tau);
    }
    g.fillStyle=ink;
    bands.forEach((path,i)=>{g.globalAlpha=attention*[.46,.79,.92][i];g.fill(path);});
    ring(g,0,0,r,ink,film?1.1:.95,attention*.76);
    ring(g,0,0,r*1.042,grid,film?1:.7,attention*.53,0,tau,[1.15,4.3]);
    ring(g,0,0,r*1.079,grid,.8,attention*.42,-2.98,-.57);
    ring(g,0,0,r*1.079,grid,.8,attention*.42,.09,2.27);
    // Lift the connections over the curved surface. Hide each endpoint as it turns away.
    const hubs=[[13,51],[35,30],[76,28],[110,42],[122,19],[141,36],[104,1],[120,-24],[28,-19],[59,56],[89,63],[50,14],[146,-9]];
    const world=hubs.map(([x,y])=>project(x*rad,y*rad));
    const routes=[[0,9],[0,1],[9,3],[1,2],[2,3],[1,8],[2,6],[6,7],[3,5],[4,5],[4,6],[7,12],[9,10],[1,11],[5,12],[10,5],[3,4]];
    for(const [i,[l,h]] of routes.entries()){
      const L=world[l],H=world[h];
      if(L[2]<0||H[2]<0)continue;
      const lift=i%3===0? .28:.16;
      const end=film?fade(t,170+i*32,720+i*32):1;
      if(!end)continue;
      g.beginPath();
      let x,y;
      for(let j=0;j<=36;j++){
        const k=j*end/36;
        const a=L[0]+(H[0]-L[0])*k,b=L[1]+(H[1]-L[1])*k,c=L[2]+(H[2]-L[2])*k;
        const offset=r*(1+sin(k*PI)*lift)/sqrt(a*a+b*b+c*c);
        x=a*offset;y=b*offset;
        if(!j)g.moveTo(x,y);else g.lineTo(x,y);
      }
      line(g,i%3?ink:gold,film?1:.82,(i%3? .64:.96)*attention);
      if(film&&end<1)disc(g,x,y,2,gold,.95);
    }
    for(const [i,[x,y,z]] of world.entries()){
      if(z<0)continue;
      const f=attention*(film?fade(t,110+i*34,300+i*34):1);
      const radius=film?max(2.4,r*.012):min(2.35,r*.035);
      const hot=i%3!==2;
      if(film&&hot)glow(g,x*r,y*r,radius*6,'#f4bc65',f*.55);
      disc(g,x*r,y*r,radius*1.5,dark?'#061529':'#f9fbff',f);
      disc(g,x*r,y*r,radius,hot?gold:ink,f);
      if(hot)ring(g,x*r,y*r,2.15*radius,gold,.85,f*.65);
    }
    g.restore();
  }
  function circuit(g,half,r,t,film,dark){
    const ink=dark?'#80b1d9':'#315579',gold=dark?'#eac784':'#a07436';
    const extent=half/r;
    const tracks=[
      [.064,.065,.61,.91],[.15,.21,.78,.74],[.235,.33,1.01,.99],
      [.32,.45,.85,.63],[.47,.67,.97,.42],[.66,.8,.87,.22],
      [.4,.55,.97,.79],[.08,.13,1.12,.84]
    ];
    for(const side of [-1,1]){
      g.save();g.scale(side,1);
      for(const direction of [-1,1]){
        g.save();g.scale(1,direction);
        for(const [i,[y0,y1,bend,run]] of tracks.entries()){
          if(i>5&&(!film||extent<1.75))continue;
          if(!film&&r<54&&i%2===1)continue;
          const j=i+(side===-1?0:1)+(direction===1?3:0);
          const start=190+j*64;
          const progress=film?fade(t,start,start+1000):1;
          if(!progress)continue;
          const terminal=film?r*.49:r*.93;
          const offset=(side===direction? .025:0)*r;
          const y=y0*r+offset,yy=y1*r+offset;
          const elbow=(bend+(side===direction? .11:.22))*r+(film?0:.17*r);
          const cap=elbow+Math.abs(yy-y);
          const far=cap+max(0,half-cap-.15*r)*(run-(side===1? .09:0));
          if(far>half-.045*r||far-cap<r*.07)continue;
          const hi=j%5===0||i===1;
          const colour=hi?gold:ink;
          const thick=(film?1.12:.88)*(hi?1.2:1);
          const alpha=film?(.45-.21*fade(t,1650,2660)):(hi? .85:.53);
          const length=far-cap+sqrt(2)*Math.abs(yy-y)+elbow-terminal;
          const trace=()=>{
            g.beginPath();
            g.moveTo(far,yy);g.lineTo(cap,yy);g.lineTo(elbow,y);g.lineTo(terminal,y);
          };
          trace();line(g,colour,thick,alpha,[length*progress+1,length+3]);
          if(film&&progress<1){
            trace();g.lineDashOffset=-(progress*length-min(.28*r,progress*length));
            line(g,hi?'#ffe5ad':'#c0e6ff',1.7,.95,[min(.28*r,progress*length),length*2+1]);g.lineDashOffset=0;
          }
          const size=film?2.7:min(2.4,r*.029);
          ring(g,far,yy,size,colour,film?1.1:.93,alpha*1.5);
          if(hi)disc(g,far,yy,size*.5,colour,alpha);
          if(i<5&&r>57&&progress>.65){
            disc(g,cap,yy,.86,colour,alpha);
            if(far-cap>r*.21)disc(g,far-.14*r,yy,1.65,colour,alpha);
          }
        }
        g.restore();
      }
      g.restore();
    }
  }
  function orbit(g,r,t,film,dark){
    const gold=dark?'#ffe0a1':'#ab7834',ink=dark?'#9fbfdd':'#244a70';
    if(!film){
      g.save();g.rotate(-.32);
      g.beginPath();g.ellipse(0,0,1.48*r,.49*r,0,-.49,2.84);
      line(g,ink,.96,.82);
      for(const angle of [.27,2.25]){
        const x=1.48*r*cos(angle),y=.49*r*sin(angle);
        disc(g,x,y,min(3.1,r*.039),gold);
        ring(g,x,y,min(5.2,r*.068),gold,.84,.66);
      }
      g.restore();
      return;
    }
    const f=fade(t,410,1250),k=fade(t,400,2130);
    if(!f)return;
    g.save();g.rotate(-.32*(1-k));
    const radius=r*.578;
    ring(g,0,0,radius,ink,.94,.38*f);
    ring(g,0,0,radius*1.13,ink,.6,.32*f);
    for(let i=0;i<144;i++){
      const angle=i*tau/144,major=i%12===0;
      if(i%36===0)continue;
      const a=radius*1.035,b=radius*(major?1.101:1.058);
      g.beginPath();g.moveTo(a*cos(angle),a*sin(angle));g.lineTo(b*cos(angle),b*sin(angle));
      line(g,major?gold:ink,major?1.4:1,(major? .83:.52)*f);
    }
    for(let i=0;i<4;i++){
      const angle=i*PI/2;
      ring(g,0,0,radius*1.13,gold,1.5,.86*f,angle-.25*f,angle+.25*f);
      ring(g,0,0,radius*1.2,ink,.76,.46*f,angle-.4*f,angle+.4*f);
      g.save();g.rotate(angle);g.translate(radius*1.13,0);g.rotate(PI/4);
      g.fillStyle=gold;g.globalAlpha=f;g.fillRect(-2.5,-2.5,5,5);
      g.restore();
    }
    g.restore();
  }
  function alloy(g,bronze){
    const colour=g.createLinearGradient(12,5,107,135);
    const gradient=bronze?['#a77433','#fff0bc','#ce9f59','#fff3c5','#bb8740','#fff0bc']:
      ['#7d9bb1','#f5fcff','#91a8bf','#e0eefc','#708ea8','#e4efff'];
    gradient.forEach((c,i)=>colour.addColorStop([0,.22,.4,.6,.77,1][i],c));
    return colour;
  }
  const profile='M60 3 114 22V61C114 95 91 120 60 135 29 120 6 95 6 61V22Z';
  const outline=new Path2D(profile);
  const inner=new Path2D('M60 14 104 29V61C104 89 85 110 60 124 35 110 16 89 16 61V29Z');
  const face=new Path2D('M60 18 100 32V61C100 87 84 105 60 120 36 105 20 87 20 61V32Z');
  const clasp=new Path2D('M43 61V50A17 17 0 0 1 77 50V61');
  const lock=new Path2D('M36 58H84Q87 58 87 61V91Q87 94 84 94H36Q33 94 33 91V61Q33 58 36 58M60 66A8 8 0 0 0 57 81V87H63V81A8 8 0 0 0 60 66Z');
  function shield(g,h,t,film){
    const appear=film?fade(t,570,1260):1;
    if(!appear)return;
    const build=film?1-Math.pow(1-fade(t,510,1690),1.7):1;
    const stamp=film?fade(t,1190,1650):1;
    const scale=h/138*(1+(1-appear)*.16);
    g.save();g.scale(scale,scale);g.translate(-60,-69);
    const gold=alloy(g,true),silver=alloy(g,false);
    const paint=(path,colour,a=1)=>{
      g.fillStyle=colour;g.globalAlpha=appear*a;g.fill(path,'evenodd');
    };
    const edge=(path,colour,width,opacity=1)=>{
      g.strokeStyle=colour;g.lineWidth=width;g.globalAlpha=appear*opacity;g.stroke(path);
    };
    const enamel=g.createLinearGradient(0,0,110,130);
    enamel.addColorStop(0,'#2b5575');enamel.addColorStop(.38,'#123351');enamel.addColorStop(1,'#061528');
    g.lineJoin='round';
    if(film){
      g.shadowBlur=32;g.shadowColor='#010916';g.shadowOffsetY=6;
    }
    paint(outline,'#0a2037');
    g.shadowBlur=g.shadowOffsetY=0;
    edge(outline,film?silver:'#edf6fb',film?3.3:5.2,.94);
    edge(outline,'#112941',1);
    paint(face,enamel);edge(face,'#97b7d7',.72,.78);
    paint(new Path2D('M60 18 100 32V61C100 87 84 105 60 120Z'),'#020d1d',.29);
    if(film){
      g.save();g.clip(face);
      g.beginPath();
      for(let i=-150;i<160;i+=3.1){g.moveTo(i,0);g.lineTo(i+130,130);}
      line(g,'#afd1fc',.42,.115*appear);g.restore();
    }
    for(const sign of [-1,1]){
      g.save();g.translate(60,0);g.scale(sign,1);g.translate(-60,0);
      const half=new Path2D('M60 8 109 25.5V61C109 91 89 115 60 129.5');
      if(build<1)g.setLineDash([179*build,190]);
      edge(half,gold,film?3.6:4.3);
      g.setLineDash([]);
      if(stamp){
        const trace=new Path2D('M84 69 95 58V46M85 83 93 75');
        edge(trace,gold,2.1,stamp);
        disc(g,95,44,2.75,gold,stamp);disc(g,93,75,2.1,gold,stamp);
      }
      g.restore();
    }
    edge(inner,gold,.7,.8*stamp);
    const catchup=film?fade(t,950,1390):1;
    g.save();g.translate(0,-8*(1-stamp));
    g.setLineDash([95*catchup,100]);edge(clasp,film?silver:'#f9fbff',7.3,catchup);
    g.restore();
    if(stamp){
      edge(new Path2D('M60 94V108'),gold,2.3,stamp);
      disc(g,60,108,2.65,gold,stamp);
      paint(lock,film?gold:'#f2cf8a',stamp);
      if(film)edge(lock,'#ffefbf',.6,stamp*.62);
      const flash=sin(PI*fade(t,1480,2210));
      if(film&&flash>.01){
        g.save();g.clip(outline);
        const x=-35+190*fade(t,1410,2190);
        const gleam=g.createLinearGradient(x-23,46,x+26,64);
        gleam.addColorStop(0,'#fff0');gleam.addColorStop(.5,'#fff8de');gleam.addColorStop(1,'#fff0');
        g.fillStyle=gleam;g.globalAlpha=flash*.25;g.fillRect(0,0,120,138);g.restore();
      }
    }
    g.restore();
  }
  function dimensions(canvas,film){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const pixel=min(film?2:3,max(devicePixelRatio||1,film?1:2),sqrt(4400000/(w*h)));
    const width=round(w*pixel),height=round(h*pixel);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    const g=canvas.getContext('2d');
    g.setTransform(width/w,0,0,height/h,0,0);
    g.clearRect(0,0,w,h);
    return {w,h,g};
  }
  function draw(canvas,t,film){
    const size=dimensions(canvas,film);
    if(!size)return;
    const {g,w,h}=size;
    const dark=film||root.dataset.theme==='night';
    const r=film?min(w*.46,h*.363,388):h*.435;
    const cx=w*.5,cy=film?h*.5-r*.24:h*.494;
    g.save();g.translate(cx,cy);g.lineCap='round';
    if(film){
      const f=fade(t,0,600);
      glow(g,0,0,1.69*r,'#174065',f*.65);
      const unit=max(38,r*.16);
      g.beginPath();
      for(let i=0;i*unit<cx;i++){
        const x=i*unit;
        for(let j=-9;j<=12;j++){
          const y=j*unit;
          if(x*x+y*y<r*r)continue;
          for(const sign of [-1,1]){
            g.moveTo(sign*x-1.25,y);g.lineTo(sign*x+1.25,y);
            g.moveTo(sign*x,y-1.25);g.lineTo(sign*x,y+1.25);
          }
        }
      }
      line(g,'#91beda',.8,.16*f);
    }
    const radius=film?r*(1.025-.15*fade(t,0,1570)):r;
    circuit(g,w/2,r,t,film,dark);
    globe(g,radius,t,film,dark);
    orbit(g,r,t,film,dark);
    if(film){
      glow(g,0,0,r*.71,'#030a15',.97*fade(t,570,1450));
      shield(g,r*.835,t,true);
    }else{
      g.translate(.58*r,.23*r);shield(g,r*1.15,t,false);
    }
    g.restore();
    return {r,cy};
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function play(){
    if(document.getElementById('splash'))return;
    const splash=document.createElement('div');
    splash.id='splash';
    splash.innerHTML='<canvas aria-hidden="true"></canvas><div class="signature" aria-hidden="true"><div class="inscription">SECURITY</div><span class="rule"><i></i></span></div><button type="button" id="skip" aria-label="跳过开场动画">跳过 <kbd>Esc</kbd></button>';
    root.classList.add('opening');
    document.body.prepend(splash);
    const canvas=splash.querySelector('canvas');
    const signature=splash.querySelector('.signature');
    const start=performance.now();
    const reduced=motion.matches;
    let id=0,timer,finished=false;
    function stop(){
      if(finished)return;
      finished=true;
      cancelAnimationFrame(id);
      clearTimeout(timer);
      document.removeEventListener('keydown',key,true);
      window.removeEventListener('pagehide',stop);
      root.classList.remove('opening');
      splash.remove();
      window.dispatchEvent(new Event('intro-finished'));
    }
    function key(e){
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();}
      stop();
    }
    function frame(now){
      if(finished)return;
      const t=max(0,now-start);
      if(t>=3020){stop();return;}
      const time=reduced?2240:t;
      try{
        const {r,cy}=draw(canvas,time,true);
        const f=fade(time,1050,1770);
        signature.style.top=cy+1.015*r+'px';
        signature.style.opacity=f;
        signature.style.transform='translate(-50%,'+(1-f)*13+'px) scale('+(1.054-.054*f)+')';
        splash.style.opacity=1-fade(time,2550,3000);
      }catch{
        stop();return;
      }
      if(!reduced)id=requestAnimationFrame(frame);
    }
    document.addEventListener('keydown',key,true);
    window.addEventListener('pagehide',stop);
    splash.addEventListener('click',stop);
    timer=setTimeout(stop,reduced?1450:3160);
    frame(start);
  }
  window.playIntro=play;
  if(root.classList.contains('opening'))play();
  document.addEventListener('DOMContentLoaded',()=>{
    const canvas=document.querySelector('.etch canvas');
    if(!canvas)return;
    const paint=()=>draw(canvas,2300,false);
    paint();
    new ResizeObserver(paint).observe(canvas);
    new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']});
  });
})();
