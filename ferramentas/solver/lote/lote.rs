use postflop_solver::*;use std::io::{BufRead,Write};use std::time::Instant;
fn amt(a:&Action)->i32{match a{Action::Bet(x)|Action::Raise(x)|Action::AllIn(x)=>*x,_=>0}}
fn pick(ac:&[Action],k:char,v:i32)->Option<usize>{match k{
 'F'=>ac.iter().position(|a|matches!(a,Action::Fold)),'X'=>ac.iter().position(|a|matches!(a,Action::Check)),
 'C'=>ac.iter().position(|a|matches!(a,Action::Call)),'A'=>ac.iter().position(|a|matches!(a,Action::AllIn(_))),
 _=>{let mut b:Option<(usize,i32)>=None;for(i,a)in ac.iter().enumerate(){let ok=if k=='B'{matches!(a,Action::Bet(_)|Action::AllIn(_))}else{matches!(a,Action::Raise(_)|Action::AllIn(_))};if ok{let d=(amt(a)-v).abs();if b.map_or(true,|x|d<x.1){b=Some((i,d))}}}
  b.filter(|x|x.1 as f32<=(v as f32*0.12).max(3.0)).map(|x|x.0)}}}
fn s1d<'a>(p:&Vec<&'a str>,i:usize,fq:bool)->&'a str{p[if fq{8}else{14}].split('|').nth(i).unwrap().split(';').next().unwrap()}
fn job(l:&str,it:u32,tgt:f32)->Result<String,String>{
 let p:Vec<&str>=l.split('\t').collect();let me:usize=p[2].parse().unwrap();let flop=flop_from_str(p[5]).map_err(|e|e)?;
 let cc=CardConfig{range:[p[3].parse().map_err(|e:String|e)?,p[4].parse().map_err(|e:String|e)?],flop,turn:NOT_DEALT,river:NOT_DEALT};
 let pot:i32=p[6].parse().unwrap();let _x=0;let st:i32=p[7].parse().unwrap();
 let s:Vec<Vec<&str>>=p[8].split('|').map(|x|x.split(';').collect()).collect();
 let mk=|b:&str,r:&str,a:&str|->Result<BetSizeOptions,String>{let mut b=b.to_string();if a=="1"{if !b.is_empty(){b+=","}b+="a";}BetSizeOptions::try_from((b.as_str(),r))};
 let dk=|b:&str|->Option<DonkSizeOptions>{if b.contains('c'){DonkSizeOptions::try_from(b).ok()}else{Some(DonkSizeOptions{donk:vec![]})}};
 let fq=p[10].split('T').next().unwrap().contains('?');let s1:Vec<Vec<&str>>=p[14].split('|').map(|x|x.split(';').collect()).collect();
 let full=|s:&Vec<Vec<&str>>|->Result<Vec<[BetSizeOptions;2]>,String>{let mut v=vec![];for x in s{v.push([mk(x[0],x[2],x[3])?,mk(x[1],x[2],x[3])?]);}Ok(v)};
 let fv=full(&s)?;let mut v=if fq{fv.clone()}else{full(&s1)?};//
 let river=v.pop().unwrap();let turn=v.pop().unwrap();let fl=v.pop().unwrap();
 let tc=TreeConfig{initial_state:BoardState::Flop,starting_pot:pot,effective_stack:st,rake_rate:0.0,rake_cap:0.0,flop_bet_sizes:fl,turn_bet_sizes:turn,river_bet_sizes:river,turn_donk_sizes:dk(if fq||s[1][0].contains('c'){s1d(&p,1,fq)}else{""}),river_donk_sizes:dk(if fq||s[2][0].contains('c'){s1d(&p,2,fq)}else{""}),add_allin_threshold:0.0,force_allin_threshold:0.08,merging_threshold:0.0};
 let tc0=tc.clone();let mut g=PostFlopGame::with_config(cc,ActionTree::new(tc)?)?;let(m,c)=g.memory_usage();if c as f64>5e9{return Err(format!("memoria {:.1}",c as f64/1e9))}
 let t0=Instant::now();g.allocate_memory(m as f64>5e9);let e=solve(&mut g,it,pot as f32*tgt,false);let t1=t0.elapsed().as_secs_f32();
 let hs=holes_to_strings(g.private_cards(me)).unwrap();let hc=p[9];let alt=format!("{}{}",&hc[2..4],&hc[0..2]);let mut h=hs.iter().position(|x|x==hc||*x==alt).ok_or("mao fora")?;let mut n=hs.len();let mut base=pot;let mut stk=st;let mut ex=e/pot as f32;
 let q:Vec<&str>=p[11].split("]],").collect();let _=q;let mut out=vec![];let mut reach=1.0f32;let mut own=1.0f32;
 for tk in p[10].split(' '){let k=tk.chars().next().unwrap();
  if k=='T'{if !g.is_chance_node(){return Err(format!("rua fora {}",tk))}let cd=card_from_str(&tk[1..])?;g.play(cd as usize);
   g.cache_normalized_weights();let tb=g.total_bet_amount();let mut rs=vec![];
   for pl in 0..2{let w=g.weights(pl).to_vec();let hh=g.private_cards(pl).to_vec();let mx=w.iter().cloned().fold(0.0f32,f32::max).max(1e-9);
    let mut r=Range::new();for(x,c)in hh.iter().enumerate(){let mut y=w[x]/mx;if pl==me&&(holes_to_strings(&[*c]).unwrap()[0]==hc||holes_to_strings(&[*c]).unwrap()[0]==alt){y=y.max(0.02)}if y>0.003{r.set_weight_by_cards(c.0,c.1,y.min(1.0))}}rs.push(r)}
   let mut b=g.current_board();b.truncate(5);let river=b.len()==5;let np=base+tb[0]+tb[1];let mut c2=tc0.clone();c2.initial_state=if river{BoardState::River}else{BoardState::Turn};c2.starting_pot=np;c2.turn_bet_sizes=fv[1].clone();c2.river_bet_sizes=fv[2].clone();c2.turn_donk_sizes=dk(s[1][0]);c2.river_donk_sizes=dk(s[2][0]);stk-=tb[0];if stk<=0{return Err("sem stack".into())}c2.effective_stack=stk;
   let cc=CardConfig{range:[rs[0],rs[1]],flop,turn:b[3],river:if river{b[4]}else{NOT_DEALT}};
   base=np;let mut g2=PostFlopGame::with_config(cc,ActionTree::new(c2)?)?;g2.allocate_memory(false);let e2=solve(&mut g2,if river{400}else{120},np as f32*0.002,false);ex=e2/np as f32;g=g2;
   let hs=holes_to_strings(g.private_cards(me)).unwrap();h=hs.iter().position(|x|x==hc||*x==alt).ok_or("mao fora")?;n=hs.len();reach=1.0;own=1.0;continue}
  if g.is_terminal_node()||g.is_chance_node(){return Err(format!("linha acabou em {}",tk))}
  let ac=g.available_actions();g.cache_normalized_weights();let cp=g.current_player();
  if k=='?'{if cp!=me{return Err("vez errada".into())}let f=g.strategy();let ev=g.expected_values_detail(me);
   let a=ac.iter().enumerate().map(|(i,a)|format!("{:?}={:.3}/{:.2}",a,f[i*n+h],ev[i*n+h]/10.0)).collect::<Vec<_>>().join(",");
   let po=base+g.total_bet_amount()[0]+g.total_bet_amount()[1];out.push(format!("{}@pote{}@vil{:.4}@eu{:.3}@eq{:.3}@{}",&tk[1..],po as f32/10.0,reach,own,g.equity(me)[h],a));continue}
  let v:i32=tk[1..].parse().unwrap_or(0);let i=pick(&ac,k,v).ok_or(format!("sem {} em {:?}",tk,ac))?;
  let f=g.strategy();if cp==me{own*=f[i*n+h]}else{let w=g.normalized_weights(cp);let nn=w.len();let t:f32=w.iter().sum();let s:f32=(0..nn).map(|x|w[x]*f[i*nn+x]).sum();reach*=if t>0.0{s/t}else{0.0}}
  g.play(i);}
 Ok(format!("{:.1}/{:.1}s m{:.2} e1 {:.4} expl{:.4} {}",t1,t0.elapsed().as_secs_f32(),m as f64/1e9,e/pot as f32,ex,out.join(" # ")))}
fn main(){let a:Vec<String>=std::env::args().collect();let it:u32=a[2].parse().unwrap();let tgt:f32=a[3].parse().unwrap();let lim:u64=a[4].parse().unwrap();let t=Instant::now();
 let done:std::collections::HashSet<String>=std::fs::read_to_string(&a[5]).unwrap_or_default().lines().map(|l|l.split('\t').next().unwrap().to_string()).collect();
 let mut o=std::fs::OpenOptions::new().create(true).append(true).open(&a[5]).unwrap();let mut n=0;
 for l in std::io::BufReader::new(std::fs::File::open(&a[1]).unwrap()).lines(){let l=l.unwrap();let id=l.split('\t').next().unwrap().to_string();if done.contains(&id){continue}if t.elapsed().as_secs()>lim{break}
  let r=match std::panic::catch_unwind(||job(&l,it,tgt)){Ok(Ok(x))=>x,Ok(Err(e))=>format!("ERRO {}",e),Err(_)=>"ERRO panico".into()};writeln!(o,"{}\t{}",id,r).unwrap();n+=1;}
 println!("{} feitas em {}s",n,t.elapsed().as_secs());}
