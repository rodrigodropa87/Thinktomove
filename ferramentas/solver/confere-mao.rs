use postflop_solver::*;use std::env;
fn main(){let a:Vec<String>=env::args().collect();let flop=&a[1];
let bb="TT:0.3,99:0.6,88-22,ATs:0.4,A9s:0.7,A8s-A6s,A5s:0.4,A4s:0.5,A3s-A2s,KJs:0.3,KTs:0.5,K9s:0.7,K8s-K2s,QJs:0.4,QTs:0.5,Q9s:0.7,Q8s-Q5s,JTs:0.4,J9s:0.6,J8s-J7s,T9s:0.5,T8s-T7s,98s:0.6,97s-96s,87s-85s,76s-75s,65s-64s,54s-53s,43s,AJo:0.4,ATo:0.8,A9o-A8o,A7o:0.5,A5o:0.4,KQo:0.4,KJo:0.7,KTo,K9o:0.6,QJo:0.8,QTo,Q9o:0.3,JTo,J9o:0.3,T9o:0.6,98o:0.4";
let bt="22+,A2s+,K2s+,Q4s+,J6s+,T6s+,96s+,85s+,75s+,64s+,53s+,43s,A3o+,K8o+,Q9o+,J9o+,T8o+,98o";
let cc=CardConfig{range:[bb.parse().unwrap(),bt.parse().unwrap()],flop:flop_from_str(flop).unwrap(),turn:NOT_DEALT,river:NOT_DEALT};
let s=|b:&str,r:&str|BetSizeOptions::try_from((b,r)).unwrap();
let tc=TreeConfig{initial_state:BoardState::Flop,starting_pot:55,effective_stack:975,rake_rate:0.0,rake_cap:0.0,
flop_bet_sizes:[s("","3x"),s(&a[6],"")],turn_bet_sizes:[s("","3x"),s(&a[7],"")],river_bet_sizes:[s(&a[8],"a"),s(&a[8],"a")],
turn_donk_sizes:None,river_donk_sizes:None,add_allin_threshold:0.0,force_allin_threshold:0.15,merging_threshold:0.1};
let mut g=PostFlopGame::with_config(cc,ActionTree::new(tc).unwrap()).unwrap();let(m,c)=g.memory_usage();eprintln!("mem {:.2} / {:.2} GB",m as f64/1e9,c as f64/1e9);
let it:u32=a.get(2).map(|x|x.parse().unwrap()).unwrap_or(150);
if it==0||c as f64>5.5e9{return}
g.allocate_memory(m as f64>5.5e9);let e=solve(&mut g,it,0.08,false);eprintln!("exploit {:.3} do pote 55",e);
let hs=|c:&[(u8,u8)]|holes_to_strings(c).unwrap();
let bi=hs(g.private_cards(1));let bo=hs(g.private_cards(0));let n=bi.len();let no=bo.len();
let ix=|g:&PostFlopGame,p:&str|g.available_actions().iter().position(|x|format!("{:?}",x).starts_with(p));
macro_rules! go{($p:expr)=>{match ix(&g,$p){Some(i)=>{g.play(i);},None=>{eprintln!("sem {} {:?}",$p,g.available_actions());return}}}}

let hero=a[5].clone();let hh=(0..n).find(|&h|bi[h]==hero).expect("hero fora do range");
let mut line=vec!["Check".to_string(),"Bet".into(),"Call".into(),a[3].clone(),"Check".into(),"Bet".into(),"Call".into(),a[4].clone(),"Check".into(),"Bet".into(),"AllIn".into()];
for x in line.drain(..){ if g.is_chance_node(){g.play(card_from_str(&x).unwrap() as usize);continue}
 g.cache_normalized_weights();let p=g.current_player();if p==1{let f=g.strategy();let ac=g.available_actions();let e=g.expected_values_detail(1);println!("hero {:?} {:?} ev {:?}",ac,(0..ac.len()).map(|k|(f[k*n+hh]*100.0).round()).collect::<Vec<_>>(),(0..ac.len()).map(|k|(e[k*n+hh]).round()/10.0).collect::<Vec<_>>());}
 let i=ix(&g,&x).unwrap();g.play(i);}
g.cache_normalized_weights();let f=g.strategy();let ac=g.available_actions();let e=g.expected_values_detail(1);
println!("RIVER {:?} freq {:?} ev {:?} eq {:.4} pot {:?}",ac,(0..ac.len()).map(|k|f[k*n+hh]).collect::<Vec<_>>(),(0..ac.len()).map(|k|e[k*n+hh]/10.0).collect::<Vec<_>>(),g.equity(1)[hh],g.total_bet_amount());
let w=g.weights(0);for h in 0..no{if w[h]>0.001&&!bo[h].contains(&hero[0..2])&&!bo[h].contains(&hero[2..4]){println!("V {} {:.3}",bo[h],w[h]);}}
}
