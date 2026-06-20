import { useState, useMemo } from "react";
import { ShoppingCart, Search, User, Plus, Minus, X, Download, CheckCircle, RotateCcw } from "lucide-react";

const PRODUCTS = [
  { id:1,  brand:"LIZARD",  code:"VB-MTX-25SS",   name:"Galaxy Star (满天星)",    image:"/products/VB-MTX-25SS.jpg",               cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",           clr:"Iridescent · Grey · Pink · Deep Blue",                                                                                          price:650, moq:6,  sz:"88×14×12" },
  { id:2,  brand:"LIZARD",  code:"VB-ZN-",         name:"LOVERAT (扎男系列)",                    cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",           clr:"Tiffany Blue · Prussian Blue · Amber Gold · Star Grey · Mars Green · Naples Yellow · China Red · Ink Black",               price:500, moq:6,  sz:"88×14×12" },
  { id:3,  brand:"LIZARD",  code:"VB-CH-BILL",     name:"Rainbow (彩虹系列)",                    cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",           clr:"Bondi Blue · Miami Pink · Midnight Black · Violet · White · Parrot Green · Rose Red · Hermes Orange · Apple Green · Naples Yellow · Metallic Silver", price:400, moq:6, sz:"88×14×12" },
  { id:4,  brand:"LIZARD",  code:"VB-SC-DD-",      name:"Multi-bag Wipe-Stained (多袋手工擦色)", cat:"LIZARD Cases", cap:"3B×4S", mat:"Calfskin Leather",                clr:"Amber Brown · Klein Blue · Burgundy Red · Sunset Purple · Lucas Green",                                                      price:680, moq:6,  sz:"86×12×23" },
  { id:5,  brand:"LIZARD",  code:"VB-SC-",         name:"Wipe-Stained (手工擦色)",               cat:"LIZARD Cases", cap:"3B×4S", mat:"Calfskin Leather",                clr:"Amber Brown · Klein Blue · Burgundy Red · Sunset Purple · Lucas Green",                                                      price:650, moq:6,  sz:"86×12×23" },
  { id:6,  brand:"LIZARD",  code:"LZ-QS-",         name:"Knight (骑士)",                         cat:"LIZARD Cases", cap:"3B×5S", mat:"Scratching Skin",                 clr:"Brown · Black",                                                                                                                 price:820, moq:6,  sz:"84×18×6"  },
  { id:7,  brand:"LIZARD",  code:"VB-COCO-",       name:"Cocohandle (可可)",                     cat:"LIZARD Cases", cap:"3B×4S", mat:"Microfiber",                      clr:"Grey · Brown · White · Green",                                                                                                  price:200, moq:6,  sz:"81×15×12" },
  { id:8,  brand:"LIZARD",  code:"VB-YX-",         name:"Ymir (游侠)",                           cat:"LIZARD Cases", cap:"3B×4S", mat:"Microfiber",                      clr:"Black · Grey",                                                                                                                  price:200, moq:6,  sz:"81×15×12" },
  { id:9,  brand:"LIZARD",  code:"LZ-Aegis-BAG",   name:"Aegis Bag",                             cat:"LIZARD Cases", cap:"3B×4S", mat:"Microfiber & Cowhide",            clr:"Black Knight · Ancient Silver",                                                                                                 price:450, moq:6,  sz:"88×16×10" },
  { id:10, brand:"LIZARD",  code:"LZ-Aegis-TUBE",  name:"Aegis Tube",                            cat:"LIZARD Cases", cap:"2B×4S", mat:"Microfiber & Cowhide",            clr:"Black · Ancient Silver",                                                                                                        price:380, moq:6,  sz:"88×15×11" },
  { id:11, brand:"LIZARD",  code:"LZ-PRISM-",      name:"Interpretation (诠释系列)",             cat:"LIZARD Cases", cap:"2B×4S", mat:"Microfiber",                      clr:"Black+Orange · Laser Green+Black · Transparent Blue/Orange/Black/Green · Orange+Black · Green+White",                        price:186, moq:6,  sz:"88×14×12" },
  { id:12, brand:"LIZARD",  code:"LZ-CB-",         name:"Rubbing Plate (搓板)",                  cat:"LIZARD Cases", cap:"3B×4S", mat:"Open-edge Buffalo Hide",          clr:"Amber Brown · Klein Blue · Burgundy Red · Lucas Green · Grey Fog",                                                          price:500, moq:6,  sz:"85×15×12" },
  { id:13, brand:"LIZARD",  code:"LZ-MAB-",        name:"Saddle (马鞍包)",                       cat:"LIZARD Cases", cap:"2B×4S", mat:"Calfskin",                        clr:"Obsidian Ink · Milk Green · Milk Coffee · Deep Black",                                                                      price:750, moq:6,  sz:"94×15×7"  },
  { id:14, brand:"LIZARD",  code:"LZ-MGY-",        name:"Mobula (魔鬼鱼)",                       cat:"LIZARD Cases", cap:"3B×4S", mat:"Top Layer Cowhide & Microfiber",  clr:"Black · Blue · Brown · Green",                                                                                                 price:420, moq:6,  sz:"85×15×12" },
  { id:15, brand:"LIZARD",  code:"VB-BG-",         name:"Piaget (伯爵)",                         cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",            clr:"Black · Clay Ash · Elephant Grey · Chestnut Brown · Green · Foggy Blue · Orange · Beige · Cherry Powder",                 price:279, moq:6,  sz:"86×15×11" },
  { id:16, brand:"LIZARD",  code:"VB-PIAGET-OST",  name:"Piaget Ostrich Pattern (伯爵鸵鸟纹)",   cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",            clr:"Blue · Yellow · Purple · Pink · Orange · Green · Black",                                                                    price:279, moq:6,  sz:"86×15×11" },
  { id:17, brand:"LIZARD",  code:"VB-PIAGET-CRO",  name:"Piaget Crocodile Pattern (伯爵鳄鱼纹)", cat:"LIZARD Cases", cap:"3B×4S", mat:"Cowhide & Microfiber",            clr:"Blue · Brown · Yellow · Black · Rose Red · Grey",                                                                           price:520, moq:6,  sz:"86×15×11" },
  { id:18, brand:"LIZARD",  code:"LZ-DPX-",        name:"Horizon (地平线)",                      cat:"LIZARD Cases", cap:"3B×4S", mat:"Prada Nylon & Microfiber",        clr:"Black · Grey · Red · Green",                                                                                                    price:320, moq:6,  sz:"85×15×12" },
  { id:19, brand:"LIZARD",  code:"LA-SCARAB-",      name:"Scarab (圣甲)",                         cat:"LIZARD Cases", cap:"3B×4S", mat:"CORDURA Nylon & Leather",         clr:"Scarab Flame · Desert Ivory · Pharaoh Burgundy · Basalt Grey · Pharaoh Oasis · Mystic Purple · Nile Blue",              price:300, moq:6,  sz:"89×14×7"  },
  { id:20, brand:"LIZARD",  code:"LA-SRB-SDW",      name:"Scarab Shadow (圣甲暗影)",              cat:"LIZARD Cases", cap:"3B×4S", mat:"CORDURA Nylon & Leather",         clr:"Shadow Black",                                                                                                                  price:400, moq:6,  sz:"89×14×7"  },
  { id:21, brand:"VIBRANT", code:"VB-HOLO-",        name:"Holographic (全息)",                    cat:"VIBRANT Cases",cap:"3B×4S", mat:"Cowhide & Microfiber",            clr:"Midnight Black · Coagulation White · Metallic Silver · Rose Powder · Apple Green · Nardo Grey",                           price:200, moq:6,  sz:"85×15×12" },
  { id:22, brand:"VIBRANT", code:"VB-HOLO-CF-",     name:"Holographic Carbon Fiber (全息碳纤维)", cat:"VIBRANT Cases",cap:"3B×4S", mat:"Cowhide & Microfiber",            clr:"Red · Black · Blue",                                                                                                            price:220, moq:6,  sz:"85×15×12" },
  { id:23, brand:"VIBRANT", code:"VB-MV-",          name:"Multi-bag Function (多袋机能)",         cat:"VIBRANT Cases",cap:"3B×4S", mat:"Burst Pattern Coated Cowhide",    clr:"Metallic Silver · Parrot Green · Midnight Black · White · Cherry Pink · Mars Green · Nardo Grey",                      price:300, moq:6,  sz:"84×14×14" },
  { id:24, brand:"VIBRANT", code:"VB-ZS-",          name:"Diamond Series (钻石系列)",             cat:"VIBRANT Cases",cap:"2B×3S", mat:"Microfiber",                      clr:"Green · Black · Orange · Blue · Pink · White · Grey",                                                                       price:120, moq:9,  sz:"86×11×10" },
  { id:25, brand:"VIBRANT", code:"VB-AY-FUR-HOE",   name:"Shadow Crusader 4-hole (暗影十字军4孔)",cat:"VIBRANT Cases",cap:"2B×2S", mat:"Microfiber & Cowhide",            clr:"Black",                                                                                                                         price:155, moq:16, sz:"85×8×6"   },
  { id:26, brand:"VIBRANT", code:"VB-AY-FVE-HOE",   name:"Shadow Crusader 5-hole (暗影十字军5孔)",cat:"VIBRANT Cases",cap:"2B×3S", mat:"Microfiber & Cowhide",            clr:"Black",                                                                                                                         price:173, moq:16, sz:"85×11×6"  },
  { id:27, brand:"VIBRANT", code:"VBC-3S-",         name:"Carbon Shield 3-slot (碳盾三槽)",       cat:"Snooker",      cap:"3-piece",mat:"Microfiber & PVC",                clr:"Pink · Purple · White · Grey · Orange · Green · Blue",                                                                      price:400, moq:9,  sz:"153×11×6" },
  { id:28, brand:"VIBRANT", code:"VBC-2S-",         name:"Carbon Shield 2-slot (碳盾两槽)",       cat:"Snooker",      cap:"2-piece",mat:"Microfiber & PVC",                clr:"Pink · White · Grey · Orange · Green · Blue · Purple",                                                                      price:350, moq:9,  sz:"153×8×6"  },
  { id:29, brand:"LIZARD",  code:"VB-XXF-",         name:"Fragrance Wind 2-slot (小香风两槽)",    cat:"Snooker",      cap:"2-piece",mat:"Microfiber & PVC",                clr:"Scented Powder · Foggy Blue · Lava Orange · Avocado Green · Lemon Green",                                                 price:320, moq:9,  sz:"153×8×6"  },
  { id:30, brand:"LIZARD",  code:"VB-XXF-RVT-",     name:"Fragrance Wind Rivet 2-slot (小香风柳钉)",cat:"Snooker",   cap:"2-piece",mat:"Microfiber & PVC",                clr:"Grey · Black",                                                                                                                  price:330, moq:9,  sz:"153×8×6"  },
  { id:31, brand:"LIZARD",  code:"VB-XXF-3",        name:"Fragrance Wind 3-slot (小香风三槽)",    cat:"Snooker",      cap:"3-piece",mat:"Microfiber & PVC",                clr:"Lemon Green · Lava Orange · Scented Powder · Bondi Blue · Coagulation White",                                              price:368, moq:9,  sz:"153.5×11×6"},
  { id:32, brand:"LIZARD",  code:"VB-XXF-RVT-3",    name:"Fragrance Wind Rivet 3-slot (小香风柳钉三槽)",cat:"Snooker",cap:"3-piece",mat:"Microfiber & PVC",               clr:"Grey · Black",                                                                                                                  price:372, moq:9,  sz:"153.5×11×6"},
  { id:33, brand:"VIBRANT", code:"VS-BZWGH2-",      name:"Weaving Pattern 2-slot (编织纹两槽)",   cat:"Snooker",      cap:"2-piece",mat:"Microfiber & PVC",                clr:"Black · Blue · Green · White",                                                                                                  price:380, moq:9,  sz:"153×8×6"  },
  { id:34, brand:"VIBRANT", code:"VS-BZWGH3-",      name:"Weaving Pattern 3-slot (编织纹三槽)",   cat:"Snooker",      cap:"3-piece",mat:"Microfiber & PVC",                clr:"White · Blue · Green",                                                                                                          price:450, moq:9,  sz:"153.5×11×6"},
  { id:35, brand:"VIBRANT", code:"VB-LXY-",         name:"Meteor Shower (流星雨)",                 cat:"Snooker",      cap:"2-piece",mat:"Microfiber & PVC",                clr:"Purple · White · Black · Orange · Green",                                                                                       price:300, moq:9,  sz:"153×8×6"  },
  { id:36, brand:"VIBRANT", code:"VB-QNW-",         name:"Houndstooth 3-slot (千鸟纹三槽)",        cat:"Snooker",      cap:"3-piece",mat:"Microfiber & PVC",                clr:"Purple · Orange · White · Black · Green",                                                                                       price:360, moq:9,  sz:"153.5×11×6"},
  { id:37, brand:"LIZARD",  code:"VB-CH-SNKR",      name:"Rainbow Snooker 2-slot (彩虹两槽)",     cat:"Snooker",      cap:"2-piece",mat:"Microfiber & PVC",                clr:"Grey · Pink · White · Green · Black · Blue · Orange",                                                                       price:280, moq:9,  sz:"153×8×6"  },
  { id:38, brand:"LIZARD",  code:"VB-CX-",          name:"Rainbow Snooker 3-slot (彩虹三槽)",     cat:"Snooker",      cap:"3-piece",mat:"Microfiber & PVC",                clr:"White · Black · Grey · Pink · Green · Blue · Orange · Silver",                                                              price:330, moq:9,  sz:"153.5×11×6"},
  { id:39, brand:"LIZARD",  code:"VB-GH-",          name:"Multi-functional Snooker (多功能小头)", cat:"Snooker",      cap:"3-piece",mat:"PVC",                             clr:"Orange · Grey · Black · White",                                                                                                 price:180, moq:9,  sz:"158×16×7" },
  { id:40, brand:"LIZARD",  code:"VB-DX-/XTG-",     name:"Long Cue Protective Cover (长杆保护套)",cat:"Snooker",      cap:"Long Cover",mat:"Fabric & Microfiber",           clr:"White · Gray Blue · Black+Orange · Black · Orange+Black · Green · Coffee",                                               price:116, moq:9,  sz:"158×16×7" },
  { id:41, brand:"VIBRANT", code:"VB-WS-",          name:"Sword Case (万晟剑)",                   cat:"Snooker",      cap:"1B×2S",  mat:"Nylon & Microfiber",              clr:"Black+Orange · Dark Green · Beige Grey · Black · Blue Grey · Orange+Black",                                               price:85,  moq:16, sz:"84×11×4"  },
  { id:42, brand:"VIBRANT", code:"VB-XYW-/EYW-",    name:"Lizard/Croc Knife Case (蜥蜴/鳄鱼纹刀)",cat:"Snooker",     cap:"1B×2S",  mat:"Leather",                         clr:"White (Lizard Pattern) · Black (Crocodile Pattern)",                                                                        price:100, moq:16, sz:"84×11×4"  },
  { id:43, brand:"LIZARD",  code:"LA-SY-SCA-WNG",   name:"Sanwing Wing Guard (圣翼)",             cat:"Accessories",  cap:"Wing Protector",mat:"Cowhide",                  clr:"Night Purple · Mars Green · Dusk Purple · Klein Blue · Burgundy Red · Amber Brown",                                       price:59,  moq:1,  sz:"17×12×4"  },
  { id:44, brand:"LIZARD",  code:"LZ-2026-5CC",      name:"2026 Five-piece Gift Box (礼盒)",       cat:"Accessories",  cap:"JP+Chalk Holder",mat:"Cowhide",                 clr:"Red · Black · Coffee",                                                                                                          price:42,  moq:1,  sz:"24.5×14×4.5"},
  { id:45, brand:"VIBRANT", code:"VS-SJT-NEW-",      name:"Chalk Holder Set × 3 (巧克夹三件套)",  cat:"Accessories",  cap:"Chalk Holder × 3",mat:"Cowhide",               clr:"Burgundy Red · Fluor. Green/Blue/Yellow/Pink/Orange · Galaxy Pink · Morandi Purple/Green · Classic Red/Black",          price:17,  moq:1,  sz:"17.5×4×0.9"},
  { id:46, brand:"VIBRANT", code:"VS-SJQ-4H",        name:"Joint Protector 4-hole (中轮收集器4孔)",cat:"Accessories", cap:"4 Joints",mat:"Cowhide",                         clr:"Orange · Stone Red · Plain Red · Light Green · Purple · Black · Rose Red",                                               price:12,  moq:1,  sz:"21×4×0.3" },
  { id:47, brand:"VIBRANT", code:"VS-SJQ-3H",        name:"Joint Protector 3-hole (中轮收集器3孔)",cat:"Accessories", cap:"3 Joints",mat:"Cowhide",                         clr:"Orange · Stone Red · Plain Red · Light Green · Purple · Black · Rose Red",                                               price:12,  moq:1,  sz:"17.5×4×0.3"},
  { id:48, brand:"LIZARD",  code:"VS-SJT-4-",        name:"Rainbow 4-piece Set (彩虹四件套)",      cat:"Accessories",  cap:"JP+Chalk Set",mat:"Cowhide",                    clr:"Beige · Rose Red · Grey · Black · Pink · Blue · Purple · Yellow",                                                          price:32,  moq:1,  sz:"19.5×14×3" },
];

const CATS = ["All","LIZARD Cases","VIBRANT Cases","Snooker","Accessories"];
const CAT_ICON = { All:"📋","LIZARD Cases":"🦎","VIBRANT Cases":"👑",Snooker:"🎯",Accessories:"🛡️" };
const BRAND_S = {
  LIZARD:  { bg:"#FFFBEB",fg:"#92400E",border:"#FDE68A",label:"LIZARD 莱瑟塔"    },
  VIBRANT: { bg:"#F0F9FF",fg:"#0369A1",border:"#BAE6FD",label:"VIBRANT 台球皇冠" },
};
const clip = (s,n=3)=>{const p=s.split(" · ");return p.length<=n?s:p.slice(0,n).join(" · ")+` +${p.length-n}`;};

export default function App() {
  const [page,  setPage]   = useState("catalog");
  const [name,  setName]   = useState("");
  const [q,     setQ]      = useState("");
  const [cat,   setCat]    = useState("All");
  const [cart,  setCart]   = useState({});
  const [prices,setPrices] = useState({});
  const [catPct,setCatPct] = useState({"LIZARD Cases":"","VIBRANT Cases":"",Snooker:"",Accessories:""});
  const [qNum]             = useState(()=>`QT-${new Date().getFullYear()}-${1000+Math.floor(Math.random()*9000)}`);

  const vis   = useMemo(()=>PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q.toLowerCase())||p.code.toLowerCase().includes(q.toLowerCase())||p.clr.toLowerCase().includes(q.toLowerCase()))),[cat,q]);
  const lines = useMemo(()=>Object.entries(cart).map(([id,qty])=>({...PRODUCTS.find(p=>p.id===+id),qty})).filter(i=>i.qty>0),[cart]);
  const count = useMemo(()=>Object.values(cart).reduce((s,v)=>s+v,0),[cart]);
  const getP  = (id,std)=>prices[id]!==undefined?prices[id]:std;
  const total  = useMemo(()=>lines.reduce((s,i)=>s+getP(i.id,i.price)*i.qty,0),[lines,prices]);
  const stdTot = useMemo(()=>lines.reduce((s,i)=>s+i.price*i.qty,0),[lines]);

  const bump=(id,d)=>setCart(p=>{const n=Math.max(0,(p[id]||0)+d);if(!n){const{[id]:_,...r}=p;return r;}return{...p,[id]:n};});
  const rm=id=>setCart(p=>{const{[id]:_,...r}=p;return r;});
  const setQty=(id,v)=>{const n=parseInt(v)||0;n?setCart(p=>({...p,[id]:n})):rm(id);};
  const applyAll=pct=>{const np={};lines.forEach(i=>{np[i.id]=parseFloat((i.price*(1-pct/100)).toFixed(2));});setPrices(np);};
  const applyCat=()=>{const np={...prices};lines.forEach(i=>{const d=parseFloat(catPct[i.cat]);if(!isNaN(d)&&d>=0)np[i.id]=parseFloat((i.price*(1-d/100)).toFixed(2));});setPrices(np);};
  const setItemPrice=(id,val)=>{const n=parseFloat(val);if(val===""||isNaN(n)){setPrices(p=>{const{[id]:_,...r}=p;return r;});}else setPrices(p=>({...p,[id]:Math.max(0,n)}));};
  const setItemDisc=(id,pct,std)=>{const d=parseFloat(pct);if(pct===""||isNaN(d)){setPrices(p=>{const{[id]:_,...r}=p;return r;});}else setPrices(p=>({...p,[id]:parseFloat((std*(1-d/100)).toFixed(2))}));};

  const th={padding:"8px 0",color:"#6B7280",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:.5};

  return (
    <div style={{fontFamily:"'Inter',-apple-system,sans-serif",background:"#F8FAFC",minHeight:"100vh"}}>

      {/* HEADER */}
      <div style={{background:"#fff",borderBottom:"1px solid #E5E7EB",position:"sticky",top:0,zIndex:100,padding:"10px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,background:"linear-gradient(135deg,#7C3AED,#1D4ED8)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:900,fontSize:11}}>万晟</div>
          <div>
            <div style={{fontWeight:800,fontSize:13,color:"#0F172A"}}>Wansheng Brand Operation (Guangzhou)</div>
            <div style={{fontSize:10,color:"#94A3B8"}}>LIZARD 莱瑟塔 & VIBRANT 台球皇冠</div>
          </div>
        </div>
        {/* Step breadcrumb */}
        <div style={{display:"flex",alignItems:"center",gap:8,fontSize:12}}>
          {[["catalog","① 客户选品"],["builder","② 设置报价"],["quote","③ 报价预览"]].map(([p,label],i)=>{
            const active=page===p,done=(page==="builder"&&i===0)||(page==="quote"&&i<=1);
            return <span key={p} style={{display:"flex",alignItems:"center",gap:8}}>
              {i>0&&<span style={{color:"#D1D5DB"}}>›</span>}
              <span style={{fontWeight:active?800:400,color:active?"#1D4ED8":done?"#059669":"#CBD5E1",cursor:done?"pointer":"default"}} onClick={()=>done&&setPage(p)}>{label}</span>
            </span>;
          })}
        </div>
        <div style={{display:"flex",gap:8}}>
          {page==="catalog"&&<button onClick={()=>setPage("builder")} disabled={count===0}
            style={{display:"flex",alignItems:"center",gap:6,background:count>0?"#1D4ED8":"#CBD5E1",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",cursor:count>0?"pointer":"not-allowed",fontSize:13,fontWeight:700,fontFamily:"inherit",position:"relative"}}>
            <ShoppingCart size={14}/>设置报价 ({count})
            {count>0&&<span style={{position:"absolute",top:-7,right:-7,background:"#EF4444",color:"#fff",borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:900}}>{count>9?"9+":count}</span>}
          </button>}
          {page==="builder"&&<button onClick={()=>setPage("quote")}
            style={{display:"flex",alignItems:"center",gap:6,background:"#059669",color:"#fff",border:"none",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:13,fontWeight:700,fontFamily:"inherit"}}>
            <CheckCircle size={14}/>生成报价单
          </button>}
          {page==="quote"&&<button onClick={()=>setPage("builder")}
            style={{background:"none",border:"1px solid #E5E7EB",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,color:"#6B7280",cursor:"pointer",fontFamily:"inherit"}}>← 返回调价</button>}
        </div>
      </div>

      {/* ─── PAGE 1: CATALOG ─── */}
      {page==="catalog"&&(
        <div style={{display:"flex",maxWidth:1120,margin:"0 auto",padding:"20px 16px",gap:18}}>
          <div style={{width:162,flexShrink:0}}>
            <div style={{background:"#fff",borderRadius:12,border:"1px solid #E5E7EB",padding:"8px 6px"}}>
              <div style={{fontSize:10,fontWeight:700,color:"#9CA3AF",textTransform:"uppercase",letterSpacing:1,padding:"2px 8px 6px"}}>Categories</div>
              {CATS.map(c=><button key={c} onClick={()=>setCat(c)}
                style={{width:"100%",display:"flex",alignItems:"center",gap:6,padding:"7px 8px",borderRadius:7,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:cat===c?700:400,color:cat===c?"#1D4ED8":"#6B7280",background:cat===c?"#EFF6FF":"transparent",textAlign:"left"}}>
                <span>{CAT_ICON[c]}</span>{c}
              </button>)}
            </div>
            {count>0&&<div style={{marginTop:12,background:"#0F172A",borderRadius:12,padding:"12px 14px"}}>
              <div style={{fontSize:10,color:"#475569",fontWeight:600,marginBottom:2}}>已选（原价合计）</div>
              <div style={{fontSize:18,fontWeight:900,color:"#E2E8F0"}}>${stdTot.toFixed(2)}</div>
              <div style={{fontSize:11,color:"#475569",marginTop:2}}>{lines.length} series · {count} pcs</div>
              <button onClick={()=>setPage("builder")}
                style={{marginTop:10,width:"100%",background:"#1D4ED8",color:"#fff",border:"none",borderRadius:7,padding:"7px 0",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                ② 前往设置报价 →
              </button>
            </div>}
          </div>
          <div style={{flex:1}}>
            <div style={{position:"relative",marginBottom:14}}>
              <Search size={13} color="#9CA3AF" style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}/>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="搜索产品 / 颜色 / 型号..."
                style={{width:"100%",padding:"9px 12px 9px 32px",borderRadius:10,border:"1px solid #E5E7EB",outline:"none",fontSize:13,fontFamily:"inherit",background:"#fff",boxSizing:"border-box"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(242px,1fr))",gap:13}}>
              {vis.map(p=>{
                const qty=cart[p.id]||0,bs=BRAND_S[p.brand];
                return <div key={p.id} style={{background:"#fff",borderRadius:13,border:`1px solid ${qty?"#BFDBFE":"#E5E7EB"}`,padding:16,boxShadow:qty?"0 0 0 2px #DBEAFE":"none",transition:"all .15s"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
                    <span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:5,background:bs.bg,color:bs.fg,border:`1px solid ${bs.border}`}}>{bs.label}</span>
                    <span style={{fontSize:9,color:"#9CA3AF",fontFamily:"monospace",background:"#F3F4F6",padding:"2px 5px",borderRadius:4,marginLeft:4}}>{p.code}</span>
                  </div>
                  {p.image && (
  <img
    src={p.image}
    alt={p.name}
    style={{
      width: "100%",
      height: 92,
      objectFit: "contain",
      background: "#F8FAFC",
      borderRadius: 8,
      marginBottom: 10
    }}
  />
)}
                  <div style={{fontSize:13,fontWeight:800,color:"#0F172A",marginBottom:3}}>{p.name}</div>
                  <div style={{fontSize:11,color:"#6B7280",marginBottom:5}}>{p.mat}</div>
                  <div style={{display:"flex",gap:4,marginBottom:6,flexWrap:"wrap"}}>
                    <span style={{fontSize:10,background:"#F1F5F9",color:"#475569",padding:"1px 6px",borderRadius:4}}>{p.cap}</span>
                    <span style={{fontSize:10,background:"#F1F5F9",color:"#475569",padding:"1px 6px",borderRadius:4}}>{p.sz} cm</span>
                  </div>
                  <div style={{fontSize:11,color:"#64748B",marginBottom:9,lineHeight:1.5}}>🎨 {clip(p.clr)}</div>
                  <div style={{fontSize:11,color:"#9CA3AF",marginBottom:10}}>MOQ: {p.moq} pcs</div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div>
                      <span style={{fontSize:17,fontWeight:800,color:"#0F172A"}}>${p.price.toFixed(2)}</span>
                      <span style={{fontSize:10,color:"#9CA3AF"}}>/pc</span>
                    </div>
                    {qty===0
                      ?<button onClick={()=>bump(p.id,p.moq)} style={{background:"#1D4ED8",color:"#fff",border:"none",borderRadius:7,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>+ 加入</button>
                      :<div style={{display:"flex",alignItems:"center",gap:4}}>
                        <button onClick={()=>bump(p.id,-p.moq)} style={{width:24,height:24,borderRadius:6,border:"1px solid #E5E7EB",background:"#F9FAFB",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Minus size={9}/></button>
                        <input value={qty} onChange={e=>setQty(p.id,e.target.value)} style={{width:44,textAlign:"center",border:"1px solid #BFDBFE",borderRadius:6,padding:"3px 0",fontSize:12,fontWeight:700,color:"#1D4ED8",background:"#EFF6FF",outline:"none",fontFamily:"inherit"}}/>
                        <button onClick={()=>bump(p.id,p.moq)} style={{width:24,height:24,borderRadius:6,border:"1px solid #BFDBFE",background:"#EFF6FF",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Plus size={9} color="#1D4ED8"/></button>
                      </div>}
                  </div>
                </div>;
              })}
              {vis.length===0&&<div style={{gridColumn:"1/-1",textAlign:"center",padding:"64px 0",color:"#9CA3AF"}}><Search size={28} color="#D1D5DB" style={{display:"block",margin:"0 auto 10px"}}/><div>No products found</div></div>}
            </div>
          </div>
        </div>
      )}

      {/* ─── PAGE 2: QUOTE BUILDER ─── */}
      {page==="builder"&&(
        <div style={{maxWidth:980,margin:"0 auto",padding:"24px 16px"}}>
          <div style={{background:"#fff",borderRadius:14,border:"1px solid #E5E7EB",padding:"20px 24px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
              <User size={14} color="#9CA3AF"/>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="客户名称 / Customer name"
                style={{flex:1,padding:"8px 12px",borderRadius:8,border:"1px solid #E5E7EB",outline:"none",fontSize:14,fontFamily:"inherit"}}/>
            </div>
            {/* Uniform */}
            <div style={{marginBottom:18}}>
              <div style={{fontSize:11,fontWeight:700,color:"#374151",marginBottom:8}}>🔧 统一折扣 — 一键应用到所有产品</div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {[3,5,8,10,12,15,18,20].map(pct=><button key={pct} onClick={()=>applyAll(pct)}
                  style={{background:"#F8FAFC",color:"#374151",border:"1px solid #E2E8F0",borderRadius:8,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  {pct}% off
                </button>)}
                <button onClick={()=>setPrices({})}
                  style={{display:"flex",alignItems:"center",gap:4,background:"#FEF2F2",color:"#991B1B",border:"1px solid #FECACA",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                  <RotateCcw size={10}/>重置
                </button>
              </div>
            </div>
            {/* By category */}
            <div>
              <div style={{fontSize:11,fontWeight:700,color:"#374151",marginBottom:8}}>📂 按品类分别设置折扣</div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
                {[["LIZARD Cases","🦎"],["VIBRANT Cases","👑"],["Snooker","🎯"],["Accessories","🛡️"]].map(([c,icon])=><div key={c}>
                  <div style={{fontSize:10,color:"#6B7280",fontWeight:600,marginBottom:4}}>{icon} {c}</div>
                  <div style={{display:"flex",alignItems:"center",background:"#F8FAFC",border:"1px solid #E5E7EB",borderRadius:8,padding:"5px 10px",gap:4}}>
                    <input value={catPct[c]} onChange={e=>setCatPct(p=>({...p,[c]:e.target.value}))} placeholder="0"
                      style={{width:38,border:"none",outline:"none",fontSize:14,fontWeight:700,color:"#0F172A",background:"transparent",fontFamily:"inherit",textAlign:"right"}}/>
                    <span style={{fontSize:12,color:"#9CA3AF",fontWeight:600}}>%</span>
                  </div>
                </div>)}
                <button onClick={applyCat}
                  style={{background:"#1D4ED8",color:"#fff",border:"none",borderRadius:8,padding:"9px 16px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
                  应用 Apply
                </button>
              </div>
            </div>
          </div>

          <div style={{background:"#fff",borderRadius:14,border:"1px solid #E5E7EB",overflow:"hidden"}}>
            <div style={{background:"#F8FAFC",borderBottom:"1px solid #F1F5F9",padding:"10px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:13,fontWeight:700,color:"#374151"}}>⬇ 直接修改成交价或折扣 — 两列实时联动</div>
              <div style={{fontSize:12,color:"#9CA3AF"}}>{lines.length} series · {count} pcs</div>
            </div>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,minWidth:680}}>
                <thead>
                  <tr style={{borderBottom:"2px solid #F1F5F9"}}>
                    <th style={{...th,textAlign:"left",paddingLeft:20}}>Product</th>
                    <th style={{...th,textAlign:"right",width:72,paddingRight:8}}>Std $</th>
                    <th style={{...th,textAlign:"center",width:82}}>Qty</th>
                    <th style={{...th,textAlign:"right",width:118,paddingRight:8,color:"#7C3AED"}}>Your Price ($)</th>
                    <th style={{...th,textAlign:"right",width:88,paddingRight:8,color:"#059669"}}>Disc %</th>
                    <th style={{...th,textAlign:"right",width:110,paddingRight:20}}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((item,idx)=>{
                    const fp=getP(item.id,item.price),disc=item.price>0?((item.price-fp)/item.price*100):0,over=prices[item.id]!==undefined,bs=BRAND_S[item.brand];
                    return <tr key={item.id} style={{borderTop:"1px solid #F8FAFC",background:idx%2?"#FAFAFA":"#fff"}}>
                      <td style={{padding:"13px 8px 13px 20px"}}>
                        <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:2}}>
                          <span style={{fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:3,background:bs.bg,color:bs.fg,whiteSpace:"nowrap"}}>{item.brand}</span>
                          <span style={{fontWeight:700,color:"#0F172A"}}>{item.name}</span>
                        </div>
                        <div style={{fontSize:11,color:"#94A3B8"}}>{item.code} · MOQ {item.moq}</div>
                      </td>
                      <td style={{textAlign:"right",padding:"13px 8px",color:"#94A3B8"}}>${item.price.toFixed(2)}</td>
                      <td style={{textAlign:"center",padding:"13px 8px"}}>
                        <div style={{display:"inline-flex",alignItems:"center",gap:4}}>
                          <button onClick={()=>bump(item.id,-item.moq)} style={{width:20,height:20,borderRadius:5,border:"1px solid #E5E7EB",background:"#F9FAFB",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Minus size={8}/></button>
                          <span style={{fontWeight:700,minWidth:28,textAlign:"center"}}>{item.qty}</span>
                          <button onClick={()=>bump(item.id,item.moq)} style={{width:20,height:20,borderRadius:5,border:"1px solid #E5E7EB",background:"#F9FAFB",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Plus size={8}/></button>
                        </div>
                      </td>
                      <td style={{textAlign:"right",padding:"13px 8px"}}>
                        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:3}}>
                          <span style={{color:"#9CA3AF",fontSize:12}}>$</span>
                          <input key={`p-${item.id}-${prices[item.id]}`}
                            defaultValue={over?prices[item.id].toFixed(2):""}
                            placeholder={item.price.toFixed(2)}
                            onBlur={e=>setItemPrice(item.id,e.target.value)}
                            style={{width:76,textAlign:"right",border:`1.5px solid ${over?"#A78BFA":"#E5E7EB"}`,borderRadius:6,outline:"none",fontFamily:"inherit",padding:"4px 7px",fontSize:13,fontWeight:700,color:over?"#6D28D9":"#374151",background:over?"#F5F3FF":"#FAFAFA"}}/>
                        </div>
                      </td>
                      <td style={{textAlign:"right",padding:"13px 8px"}}>
                        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:3}}>
                          <input key={`d-${item.id}-${prices[item.id]}`}
                            defaultValue={over?disc.toFixed(1):""}
                            placeholder="0"
                            onBlur={e=>setItemDisc(item.id,e.target.value,item.price)}
                            style={{width:46,textAlign:"right",border:"1px solid #E5E7EB",borderRadius:6,outline:"none",fontFamily:"inherit",padding:"4px 5px",fontSize:12,fontWeight:700,color:over&&disc>0?"#059669":"#374151",background:"#F8FAFC"}}/>
                          <span style={{color:"#9CA3AF",fontSize:11}}>%</span>
                        </div>
                      </td>
                      <td style={{textAlign:"right",padding:"13px 20px 13px 8px"}}>
                        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8}}>
                          <span style={{fontWeight:800,color:"#0F172A"}}>${(fp*item.qty).toFixed(2)}</span>
                          <button onClick={()=>rm(item.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#D1D5DB",padding:0,display:"flex"}}><X size={12}/></button>
                        </div>
                      </td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
            <div style={{padding:"16px 20px",borderTop:"2px solid #F1F5F9",display:"flex",justifyContent:"flex-end",alignItems:"flex-end",gap:32,background:"#FAFAFA"}}>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Standard Total</div>
                <div style={{fontSize:14,color:"#CBD5E1",textDecoration:"line-through"}}>${stdTot.toFixed(2)}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Client Saves</div>
                <div style={{fontSize:15,color:stdTot!==total?"#059669":"#CBD5E1",fontWeight:700}}>{stdTot!==total?`-$${(stdTot-total).toFixed(2)}`:"—"}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:11,color:"#9CA3AF",marginBottom:2}}>Quote Total (FOB)</div>
                <div style={{fontSize:24,fontWeight:900,color:"#1D4ED8"}}>${total.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── PAGE 3: QUOTE PREVIEW ─── */}
      {page==="quote"&&(
        <div style={{maxWidth:820,margin:"0 auto",padding:"24px 16px"}}>
          <div style={{background:"#fff",borderRadius:16,border:"1px solid #E5E7EB",overflow:"hidden",boxShadow:"0 6px 24px rgba(0,0,0,0.07)"}}>
            <div style={{background:"linear-gradient(135deg,#1E1B4B,#1D4ED8,#7C3AED)",padding:"28px 32px",color:"#fff"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div><div style={{fontSize:28,fontWeight:900,letterSpacing:-1}}>QUOTATION</div><div style={{fontSize:12,color:"#C7D2FE",marginTop:2}}>#{qNum}</div></div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontWeight:800,fontSize:14}}>Wansheng Brand Operation (Guangzhou) Co., Ltd.</div>
                  <div style={{fontSize:11,color:"#C7D2FE",marginTop:2}}>LIZARD 莱瑟塔 & VIBRANT 台球皇冠 · Guangzhou, China</div>
                </div>
              </div>
              <div style={{marginTop:20,paddingTop:16,borderTop:"1px solid rgba(255,255,255,0.15)",display:"flex",justifyContent:"space-between"}}>
                <div><div style={{fontSize:10,color:"#A5B4FC",fontWeight:600,marginBottom:4}}>BILL TO</div><div style={{fontWeight:700,fontSize:15}}>{name||"—"}</div></div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:10,color:"#A5B4FC",fontWeight:600,marginBottom:4}}>DATE</div>
                  <div style={{fontWeight:600}}>{new Date().toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}</div>
                  <div style={{fontSize:11,color:"#A5B4FC",marginTop:4}}>Valid for 30 days</div>
                </div>
              </div>
            </div>
            <div style={{padding:"24px 32px"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{borderBottom:"2px solid #F1F5F9"}}>
                    <th style={{...th,textAlign:"left"}}>Product / Series</th>
                    <th style={{...th,textAlign:"center",width:55}}>MOQ</th>
                    <th style={{...th,textAlign:"center",width:60}}>Qty</th>
                    <th style={{...th,textAlign:"right",width:95}}>Unit Price</th>
                    <th style={{...th,textAlign:"right",width:110}}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map(item=>{
                    const fp=getP(item.id,item.price),bs=BRAND_S[item.brand];
                    return <tr key={item.id} style={{borderBottom:"1px solid #F8FAFC"}}>
                      <td style={{padding:"12px 0"}}>
                        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                          <span style={{fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:4,background:bs.bg,color:bs.fg}}>{item.brand}</span>
                          <span style={{fontWeight:700,color:"#0F172A"}}>{item.name}</span>
                        </div>
                        <div style={{fontSize:11,color:"#94A3B8"}}>{item.code} · {item.mat} · {item.cap}</div>
                        <div style={{fontSize:11,color:"#64748B",marginTop:1}}>🎨 {clip(item.clr,4)}</div>
                        <div style={{fontSize:10,color:"#94A3B8",fontStyle:"italic",marginTop:1}}>Please specify color in order notes</div>
                      </td>
                      <td style={{textAlign:"center",color:"#94A3B8",fontSize:12}}>{item.moq}</td>
                      <td style={{textAlign:"center",fontWeight:700,color:"#0F172A"}}>{item.qty}</td>
                      <td style={{textAlign:"right",fontWeight:700,color:"#1D4ED8"}}>${fp.toFixed(2)}</td>
                      <td style={{textAlign:"right",fontWeight:800,color:"#0F172A"}}>${(fp*item.qty).toFixed(2)}</td>
                    </tr>;
                  })}
                </tbody>
              </table>
              <div style={{display:"flex",justifyContent:"flex-end",marginTop:20}}>
                <div style={{width:255}}>
                  {stdTot!==total&&<div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#059669",marginBottom:6}}>
                    <span>Negotiated Savings</span><span>-${(stdTot-total).toFixed(2)}</span>
                  </div>}
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:19,fontWeight:900,color:"#0F172A",borderTop:"2px solid #F1F5F9",paddingTop:10}}>
                    <span>Total (FOB)</span><span style={{color:"#1D4ED8"}}>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div style={{marginTop:22,background:"#F8FAFC",borderRadius:10,padding:"14px 18px",fontSize:12,color:"#6B7280",lineHeight:1.9}}>
                <div style={{fontWeight:700,color:"#374151",marginBottom:4}}>Terms & Conditions</div>
                <div>• Payment: 30% T/T deposit + 70% balance before shipment</div>
                <div>• Lead Time: 45–60 days after receiving deposit</div>
                <div>• Port of Loading: Guangzhou / Ningbo / Shanghai, China</div>
                <div>• Color specifications must be confirmed with order; prices valid for 30 days</div>
              </div>
              <div style={{display:"flex",gap:10,marginTop:20}}>
                <button style={{flex:1,background:"#1D4ED8",color:"#fff",border:"none",borderRadius:10,padding:"13px 0",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                  <CheckCircle size={15}/>确认报价 / Confirm Order
                </button>
                <button style={{background:"#F1F5F9",color:"#475569",border:"none",borderRadius:10,padding:"13px 18px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6}}>
                  <Download size={14}/>Export PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
