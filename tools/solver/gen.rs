use postflop_solver::*;
use std::collections::HashMap;
use std::fmt::Write as _;
struct R(u64);
impl R { fn f(&mut self)->f64{ self.0^=self.0<<13; self.0^=self.0>>7; self.0^=self.0<<17; ((self.0>>11) as f64)/((1u64<<53) as f64)} fn n(&mut self,n:usize)->usize{ (self.f()*n as f64) as usize } }
fn an(a:&Action)->(String,i32){ match a { Action::Fold=>("F".into(),0),Action::Check=>("X".into(),0),Action::Call=>("C".into(),0),Action::Bet(x)=>("B".into(),*x),Action::Raise(x)=>("R".into(),*x),Action::AllIn(x)=>("A".into(),*x),_=>("?".into(),0)} }
type Lk=Vec<(Vec<usize>,Vec<f32>)>;
// percorre os nós do vilão no flop e no turn e devolve a estratégia torcida
fn walk(g:&mut PostFlopGame, vil:usize, kind:&str, x:f32, depth:usize, out:&mut Lk){
  if g.is_terminal_node(){return;}
  let h=g.history().to_vec();
  if g.is_chance_node(){ if depth>=1 {return;} let pc=g.possible_cards(); for c in 0..52usize{ if pc>>c&1==1 { g.play(c); walk(g,vil,kind,x,depth+1,out); g.apply_history(&h);} } return; }
  let acts=g.available_actions(); let n=acts.len();
  if g.current_player()==vil { g.cache_normalized_weights(); let mut s=g.strategy(); let m=g.private_cards(vil).len(); let eq=g.equity(vil);
    let facing=acts.iter().any(|a|matches!(a,Action::Fold)); let mut ch=false;
    let fi=acts.iter().position(|a|matches!(a,Action::Fold)); let ci=acts.iter().position(|a|matches!(a,Action::Call)); let xi=acts.iter().position(|a|matches!(a,Action::Check));
    for i in 0..m { match kind {
      "overfold" if facing => { let c=ci.unwrap(); let f=fi.unwrap(); if eq[i]<0.62 { let t=s[c*m+i]*x; s[c*m+i]-=t; s[f*m+i]+=t; ch=true; } }
      "station" if facing => { let c=ci.unwrap(); let f=fi.unwrap(); let t=s[f*m+i]*(if eq[i]>0.16 {x} else {x*0.3}); s[f*m+i]-=t; s[c*m+i]+=t; ch=true; }
      "overbet" if !facing && depth==0 => { let c=xi.unwrap(); let t=s[c*m+i]*x; s[c*m+i]-=t; s[(c+1)*m+i]+=t; ch=true; }
      "overbet" if !facing && depth==1 => { let c=xi.unwrap(); if eq[i]<0.6 { let mut t=0.0; for a in 0..n { if a!=c { t+=s[a*m+i]*x; s[a*m+i]*=1.0-x; } } s[c*m+i]+=t; ch=true; } }
      "passive" if !facing => { let c=xi.unwrap(); if eq[i]<0.72 { let mut t=0.0; for a in 0..n { if a!=c { t+=s[a*m+i]*x; s[a*m+i]*=1.0-x; } } s[c*m+i]+=t; ch=true; } }
      _=>{} } }
    if ch { out.push((h.clone(),s)); }
  }
  for a in 0..n { g.play(a); walk(g,vil,kind,x,depth,out); g.apply_history(&h); }
}
fn main(){
  let spec=std::fs::read_to_string(std::env::args().nth(1).unwrap()).unwrap();
  let m:HashMap<&str,&str>=spec.lines().filter_map(|l|l.split_once('=')).collect();
  let i=|k:&str|m[k].parse::<i32>().unwrap(); let bs=|k:&str|{let (a,b)=m[k].split_once('|').unwrap(); BetSizeOptions::try_from((a,b)).unwrap()};
  if let Some(f)=m.get("icm"){ let t=std::fs::read_to_string(f).unwrap(); let v:Vec<Vec<f64>>=t.lines().map(|l|l.split_whitespace().map(|x|x.parse().unwrap()).collect()).collect(); let _=ICM.set([(v[0].clone(),v[1].clone()),(v[2].clone(),v[3].clone())]); }
  let cc=CardConfig{range:[m["oop"].parse().unwrap(),m["ip"].parse().unwrap()],flop:flop_from_str(m["flop"]).unwrap(),turn:NOT_DEALT,river:NOT_DEALT};
  let sp=i("pot"); let cap=m.get("cap").map(|x|x.parse::<u64>().unwrap()).unwrap_or(3_000_000_000);
  let tc=TreeConfig{initial_state:BoardState::Flop,starting_pot:sp,effective_stack:i("stack"),rake_rate:0.0,rake_cap:0.0,
    flop_bet_sizes:[bs("fo"),bs("fi")],turn_bet_sizes:[bs("to"),bs("ti")],river_bet_sizes:[bs("ro"),bs("ri")],turn_donk_sizes:m.get("td").map(|s|DonkSizeOptions{donk:if s.is_empty(){vec![]}else{DonkSizeOptions::try_from(*s).unwrap().donk}}),river_donk_sizes:Some(DonkSizeOptions::try_from("50%").unwrap()),add_allin_threshold:1.5,force_allin_threshold:0.15,merging_threshold:0.1};
  let mk=||PostFlopGame::with_config(cc.clone(),ActionTree::new(tc.clone()).unwrap()).unwrap();
  let mut g=mk(); let (a,b)=g.memory_usage(); let comp=a>cap; eprint!("mem {}MB comp {} ",a>>20,b>>20);
  g.allocate_memory(comp); let it=i("iters") as u32; let target=sp as f32*m["target"].parse::<f32>().unwrap();
  let mut ex=solve(&mut g,it,target,false);
  let hero=i("hero") as usize; let vil=hero^1;
  if let Some(k)=m.get("leak"){ let (k,x)=k.split_once(':').unwrap(); let mut l:Lk=vec![]; walk(&mut g,vil,k,x.parse().unwrap(),0,&mut l); g=mk(); g.allocate_memory(comp); for (h,s) in &l { g.apply_history(h); g.lock_current_strategy(s);} g.back_to_root(); eprint!("locks {} ",l.len()); ex=solve(&mut g,it,target,false); }
  eprintln!("expl {:.3}% pot",ex/sp as f32*100.0);
  let icm=ICM.get(); let hc=g.private_cards(hero).to_vec(); let vc=g.private_cards(vil).to_vec();
  let hw=g.initial_weights_pub(hero); let vw=g.initial_weights_pub(vil);
  g.back_to_root(); g.cache_normalized_weights(); { let e=g.expected_values(hero); let q=g.equity(hero); let mut o=String::from("{\"root\":["); for (k,c) in hc.iter().enumerate(){ if hw[k]>0.0 { write!(o,"{}[{},{},{:.2},{:.4},{:.3}]",if o.ends_with('['){""}else{","},c.0,c.1,e[k],q[k],hw[k]).unwrap(); } } println!("{}]}}",o); }
  let mut r=R(i("seed") as u64*7919+104729); let flop=cc.flop; let want=i("n") as usize; let only:Vec<&str>=m.get("only").map(|s|s.split(',').collect()).unwrap_or_default();
  let rk="23456789TJQKA".as_bytes(); let cls=|c:(u8,u8)|{ let (a,b)=(c.0.max(c.1),c.0.min(c.1)); let (x,y)=(rk[(a>>2) as usize] as char,rk[(b>>2) as usize] as char); if a>>2==b>>2 {format!("{x}{y}")} else {format!("{x}{y}{}",if a&3==b&3{"s"}else{"o"})}};
  let mut done=0; let mut tries=0;
  while done<want && tries<want*60 { tries+=1;
    let hi=r.n(hc.len()); if r.f()>hw[hi] as f64 {continue;} let hh=hc[hi]; if flop.contains(&hh.0)||flop.contains(&hh.1){continue;} if !only.is_empty() && !only.contains(&cls(hh).as_str()){continue;}
    let vi=r.n(vc.len()); if r.f()>vw[vi] as f64 {continue;} let vh=vc[vi]; let used=|c:u8|c==hh.0||c==hh.1||c==vh.0||c==vh.1; if used(flop[0])||used(flop[1])||used(flop[2])||vh.0==hh.0||vh.0==hh.1||vh.1==hh.0||vh.1==hh.1{continue;}
    g.back_to_root(); let mut o=format!("{{\"h\":[{},{}],\"v\":[{},{}],\"l\":[",hh.0,hh.1,vh.0,vh.1); let mut first=true; let mut agg=0; let mut nd=0; let mut bad=false;
    let mut push=|o:&mut String,s:String|{ if !first {o.push(',');} first=false; o.push_str(&s); };
    loop { if g.is_terminal_node(){break;}
      if g.is_chance_node(){ let bd=g.current_board(); let c=loop{ let c=r.n(52) as u8; if !used(c)&&!bd.contains(&c){break c;} }; g.play(c as usize); push(&mut o,format!("{{\"c\":{c}}}")); continue; }
      let acts=g.available_actions(); let p=g.current_player(); let nm=g.private_cards(p).len(); let s=g.strategy();
      if p==vil { let mut u=r.f() as f32; let mut a=acts.len()-1; for k in 0..acts.len(){ u-=s[k*nm+vi]; if u<=0.0 {a=k;break;} } let (t,x)=an(&acts[a]); push(&mut o,format!("{{\"p\":{p},\"a\":\"{t}\",\"x\":{x}}}")); g.play(a); }
      else { g.cache_normalized_weights(); let e=g.expected_values_detail(p); let q=g.equity(p); let tb=g.total_bet_amount();
        let mut ev:Vec<f32>=(0..acts.len()).map(|k|e[k*nm+hi]).collect(); if let (Some(t),Action::Fold)=(icm,acts[0]){ ev[0]=(t[hero].1[tb[hero] as usize]+sp as f64*0.5+tb[hero] as f64) as f32; }
        if g.normalized_weights(p)[hi]<=1e-7 {bad=true;break;}
        let best=(0..acts.len()).max_by(|&a,&b|ev[a].total_cmp(&ev[b])).unwrap();
        // entre ações empatadas, sorteia pela frequência do solver
        let mut c=best; { let mut u=r.f() as f32; for k in 0..acts.len(){ u-=s[k*nm+hi]; if u<=0.0 { if ev[best]-ev[k]<1.0 {c=k;} break; } } }
        if matches!(acts[c],Action::Bet(_)|Action::Raise(_)|Action::AllIn(_)){agg+=1;} nd+=1;
        let mut d=format!("{{\"p\":{p},\"d\":["); for k in 0..acts.len(){ let (t,x)=an(&acts[k]); write!(d,"{}[\"{t}\",{x},{:.2},{:.3}]",if k>0{","}else{""},ev[k],s[k*nm+hi]).unwrap(); }
        write!(d,"],\"k\":{c},\"q\":{:.4},\"tb\":[{},{}],\"o\":[",q[hi],tb[0],tb[1]).unwrap(); let w=g.weights(vil).to_vec(); let bd=g.current_board(); let mut f1=true;
        let hist=g.history().to_vec(); let mut ff:Vec<f32>=vec![-1.0;acts.len()]; let mut fk:Vec<f32>=vec![]; for k in 0..acts.len(){ if matches!(acts[k],Action::Bet(_)|Action::Raise(_)|Action::AllIn(_)){ g.play(k); if !g.is_terminal_node()&&!g.is_chance_node(){ let a2=g.available_actions(); if let Some(z)=a2.iter().position(|a|matches!(a,Action::Fold)){ let st=g.strategy(); let ml=vc.len(); let(mut x,mut y)=(0.0,0.0); for (j,c2) in vc.iter().enumerate(){ if c2.0!=hh.0&&c2.0!=hh.1&&c2.1!=hh.0&&c2.1!=hh.1&&!bd.contains(&c2.0)&&!bd.contains(&c2.1){ x+=w[j]*st[z*ml+j]; y+=w[j]; } } ff[k]=if y>0.0{x/y}else{0.0}; if k==c {fk=st[z*ml..(z+1)*ml].to_vec();} } } g.apply_history(&hist); } } for (k,c2) in vc.iter().enumerate(){ if w[k]>0.004 && c2.0!=hh.0&&c2.0!=hh.1&&c2.1!=hh.0&&c2.1!=hh.1&&!bd.contains(&c2.0)&&!bd.contains(&c2.1) { write!(d,"{}[{},{},{:.3}{}]",if f1{""}else{","},c2.0,c2.1,w[k],if fk.is_empty(){String::new()}else{format!(",{:.2}",fk[k])}).unwrap(); f1=false; } }
        write!(d,"],\"ff\":{:?}}}",ff).unwrap(); push(&mut o,d); g.play(c); }
    }
    if bad||nd<2||agg<1 {continue;} let tb=g.total_bet_amount(); println!("{}],\"tb\":[{},{}]}}",o,tb[0],tb[1]); done+=1;
  }
}
