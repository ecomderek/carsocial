'use client';
import { useState, useEffect, useRef, useCallback } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  white:"#FFFFFF", bg:"#F4F4F6", bg2:"#ECECEC",
  g1:"#F2F2F2", g2:"#E4E4E4", g3:"#C8C8C8",
  g4:"#9E9E9E", g5:"#636363", g7:"#2A2A2A", g9:"#0E0E0E",
  accent:"#1A56DB", aL:"#EBF2FF", aM:"#BFDBFE",
  gold:"#F59E0B", goldL:"#FEF3C7",
  green:"#16A34A", greenL:"#DCFCE7",
  red:"#DC2626", redL:"#FEE2E2",
};
const R = { xs:"8px", sm:"12px", md:"18px", lg:"24px", xl:"32px" };

// ─── CSS ─────────────────────────────────────────────────────────────────────
const G = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
:root{
  --ff-d:'Syne',sans-serif; --ff-b:'DM Sans',sans-serif;
  --nav-h:60px; --top-h:52px; --sb:env(safe-area-inset-bottom,0px);
  --sh-sm:0 1px 4px rgba(0,0,0,.06);
  --sh-md:0 4px 20px rgba(0,0,0,.09);
  --sh-lg:0 12px 48px rgba(0,0,0,.15);
  --tr:.17s cubic-bezier(.4,0,.2,1);
}
html,body{height:100%;font-family:var(--ff-b);-webkit-font-smoothing:antialiased;overscroll-behavior:none;background:#F4F4F6;color:#0E0E0E;}
button{font-family:var(--ff-b);cursor:pointer;border:none;background:none;}
input,textarea,select{font-family:var(--ff-b);}
::-webkit-scrollbar{display:none;} * {scrollbar-width:none;}

/* APP SHELL — fixed height, no overflow */
.shell{display:flex;flex-direction:column;height:100svh;max-height:100svh;overflow:hidden;position:fixed;inset:0;}
.topbar{flex-shrink:0;height:var(--top-h);background:#fff;border-bottom:1px solid #E4E4E4;display:flex;align-items:center;padding:0 14px;gap:8px;z-index:50;}
.scroller{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;background:#F4F4F6;}
.botnav{flex-shrink:0;height:calc(var(--nav-h) + var(--sb));padding-bottom:var(--sb);background:#fff;border-top:1px solid #E4E4E4;display:flex;align-items:flex-start;justify-content:space-around;z-index:50;padding-top:6px;}

/* BOTTOM NAV ITEMS */
.bni{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1;padding:4px 6px;cursor:pointer;color:#9E9E9E;border:none;background:none;min-height:44px;justify-content:center;transition:color .15s;position:relative;}
.bni.active{color:#0E0E0E;}
.bni-icon{font-size:21px;line-height:1.1;}
.bni-lbl{font-size:10px;font-weight:600;letter-spacing:.1px;}
.bni-dot{position:absolute;top:3px;right:calc(50% - 15px);width:7px;height:7px;background:#DC2626;border-radius:50%;border:2px solid #fff;}
.bn-plus{width:50px;height:50px;background:#0E0E0E;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;color:#fff;flex-shrink:0;margin-top:-8px;box-shadow:0 4px 14px rgba(0,0,0,.28);border:none;cursor:pointer;transition:transform .15s;}
.bn-plus:active{transform:scale(.92);}

/* AVATAR */
.av{border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-family:var(--ff-d);overflow:hidden;}

/* CARD */
.card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:var(--sh-sm);}
.card-outline{background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E4E4E4;}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:12px;font-family:var(--ff-b);font-weight:600;cursor:pointer;transition:var(--tr);border:none;white-space:nowrap;}
.btn:active{opacity:.82;transform:scale(.97);}
.btn-lg{padding:13px 22px;font-size:15px;}
.btn-md{padding:10px 18px;font-size:14px;}
.btn-sm{padding:7px 14px;font-size:13px;}
.btn-xs{padding:5px 10px;font-size:12px;}
.btn-ico{padding:9px;border-radius:10px;}
.btn-ico-sm{padding:7px;border-radius:8px;}
.btn-dk{background:#0E0E0E;color:#fff;}
.btn-accent{background:#1A56DB;color:#fff;}
.btn-light{background:#F2F2F2;color:#0E0E0E;border:1px solid #E4E4E4;}
.btn-ghost{background:transparent;color:#636363;}
.btn-ghost:active{background:#F2F2F2;}
.btn-gold{background:#F59E0B;color:#1a0f00;}
.btn-follow{background:#EBF2FF;color:#1A56DB;border:1.5px solid #BFDBFE;}
.btn-following{background:#F2F2F2;color:#9E9E9E;border:1px solid #E4E4E4;}
.btn-danger{background:#FEE2E2;color:#DC2626;}

/* INPUTS */
.inp{width:100%;padding:12px 14px;border:1.5px solid #E4E4E4;border-radius:12px;font-size:15px;color:#0E0E0E;background:#fff;outline:none;transition:border-color .15s,box-shadow .15s;}
.inp:focus{border-color:#1A56DB;box-shadow:0 0 0 3px #EBF2FF;}
.inp::placeholder{color:#9E9E9E;}
.inp-lbl{font-size:13px;font-weight:600;color:#2A2A2A;margin-bottom:6px;display:block;}
.inp-g{margin-bottom:13px;}
.inp-search{padding-left:40px;}
.sico{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:16px;color:#9E9E9E;pointer-events:none;}

/* TAGS */
.tag{display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:600;}
.tag-blue{background:#EBF2FF;color:#1A56DB;}
.tag-green{background:#DCFCE7;color:#16A34A;}
.tag-gold{background:#FEF3C7;color:#92400e;}
.tag-gray{background:#F2F2F2;color:#636363;}
.tag-red{background:#FEE2E2;color:#DC2626;}
.tag-dealer{background:#FEF3C7;color:#78350f;border:1px solid #fcd34d;}

/* MODAL SHEET */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.52);backdrop-filter:blur(8px);z-index:200;display:flex;flex-direction:column;justify-content:flex-end;animation:ovIn .18s ease;}
@keyframes ovIn{from{opacity:0}to{opacity:1}}
.sheet{background:#fff;border-radius:24px 24px 0 0;max-height:90svh;overflow-y:auto;animation:shUp .26s cubic-bezier(.3,1.1,.5,1);}
@keyframes shUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
.sheet-handle{width:38px;height:4px;background:#C8C8C8;border-radius:2px;margin:11px auto 18px;}
.sheet-body{padding:0 18px 32px;}
.sheet-title{font-family:var(--ff-d);font-size:19px;font-weight:800;color:#0E0E0E;letter-spacing:-.4px;margin-bottom:18px;}

/* TOAST */
.toast-wrap{position:fixed;top:calc(var(--top-h) + 8px);left:50%;transform:translateX(-50%);z-index:9999;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:8px;width:calc(100% - 28px);max-width:340px;}
.toast{padding:11px 16px;border-radius:12px;font-size:13px;font-weight:500;box-shadow:var(--sh-lg);animation:tIn .22s ease;display:flex;align-items:center;gap:8px;width:100%;}
@keyframes tIn{from{transform:translateY(-10px);opacity:0}to{transform:translateY(0);opacity:1}}
.t-dk{background:#0E0E0E;color:#fff;}
.t-green{background:#16A34A;color:#fff;}
.t-red{background:#DC2626;color:#fff;}
.t-gold{background:#F59E0B;color:#1a0f00;}

/* AUTH */
.auth-root{min-height:100svh;display:flex;flex-direction:column;background:#fff;}
.auth-hero{background:#0E0E0E;height:42svh;min-height:220px;display:flex;flex-direction:column;justify-content:flex-end;padding:24px 22px;position:relative;overflow:hidden;flex-shrink:0;}
.auth-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 25% 80%,rgba(26,86,219,.38) 0%,transparent 55%),radial-gradient(ellipse at 85% 15%,rgba(245,158,11,.22) 0%,transparent 45%);}
.auth-hero-inner{position:relative;z-index:1;}
.auth-brand{font-family:var(--ff-d);font-size:24px;font-weight:800;color:#fff;letter-spacing:-.8px;}
.auth-brand em{color:#1A56DB;font-style:normal;}
.auth-hl{font-family:var(--ff-d);font-size:30px;font-weight:800;color:#fff;line-height:1.1;letter-spacing:-1px;margin-top:8px;}
.auth-hl span{color:rgba(255,255,255,.18);}
.auth-chips{display:flex;gap:7px;margin-top:12px;flex-wrap:wrap;}
.auth-chip{padding:5px 11px;border-radius:20px;border:1px solid rgba(255,255,255,.14);font-size:11px;color:rgba(255,255,255,.6);}
.auth-body{flex:1;padding:22px 18px 32px;overflow-y:auto;}
.auth-form-title{font-family:var(--ff-d);font-size:22px;font-weight:800;color:#0E0E0E;letter-spacing:-.5px;margin-bottom:4px;}
.auth-form-sub{font-size:14px;color:#9E9E9E;margin-bottom:20px;}
.acc-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px;}
.acc-card{padding:14px 10px;border-radius:16px;border:2px solid #E4E4E4;cursor:pointer;text-align:center;transition:border-color .15s,background .15s;}
.acc-card:active{transform:scale(.97);}
.acc-card.sel{border-color:#1A56DB;background:#EBF2FF;}
.acc-card.sel-d{border-color:#F59E0B;background:#FEF3C7;}
.acc-ico{font-size:22px;margin-bottom:5px;}
.acc-lbl{font-size:13px;font-weight:700;color:#0E0E0E;}
.acc-sub{font-size:11px;color:#9E9E9E;margin-top:2px;}
.divider{display:flex;align-items:center;gap:10px;margin:14px 0;}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:#E4E4E4;}
.divider span{font-size:13px;color:#9E9E9E;}
.auth-switch{text-align:center;font-size:14px;color:#9E9E9E;margin-top:16px;}
.auth-switch a{color:#1A56DB;font-weight:600;cursor:pointer;}

/* TOPBAR BRAND */
.tb-brand{font-family:var(--ff-d);font-size:20px;font-weight:800;letter-spacing:-.5px;color:#0E0E0E;}
.tb-brand em{color:#1A56DB;font-style:normal;}
.tb-title{font-family:var(--ff-d);font-size:17px;font-weight:700;color:#0E0E0E;}
.tb-right{display:flex;gap:2px;margin-left:auto;}
.tb-back{display:flex;align-items:center;gap:4px;font-size:15px;font-weight:600;color:#0E0E0E;cursor:pointer;padding:6px 2px;}

/* STORIES */
.stories{display:flex;gap:11px;padding:13px 14px 6px;overflow-x:auto;}
.story{display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;flex-shrink:0;}
.s-ring{padding:2.5px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ef4444,#8b5cf6);}
.s-ring.seen{background:#C8C8C8;}
.s-inner{padding:2px;background:#fff;border-radius:50%;}
.s-name{font-size:10px;color:#636363;font-weight:500;max-width:54px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

/* POST */
.post{background:#fff;margin-bottom:8px;}
.post-head{display:flex;align-items:center;gap:10px;padding:12px 14px 10px;}
.post-uname{font-size:14px;font-weight:700;color:#0E0E0E;}
.post-time{font-size:12px;color:#9E9E9E;margin-top:1px;}
.post-img{width:100%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:86px;background:linear-gradient(145deg,#F2F2F2,#ECECEC);}
.post-acts{display:flex;align-items:center;gap:0;padding:4px 8px;}
.pab{display:flex;align-items:center;gap:4px;padding:8px 10px;border-radius:8px;font-size:13px;color:#636363;cursor:pointer;font-weight:500;border:none;background:none;transition:background .12s;}
.pab:active{background:#F2F2F2;}
.pab.liked{color:#DC2626;}
.pab.saved{color:#1A56DB;}
.post-cap{padding:0 14px 12px;font-size:14px;line-height:1.55;color:#2A2A2A;}
.post-cap strong{color:#0E0E0E;}
.post-pill{display:inline-flex;align-items:center;gap:5px;background:#F2F2F2;border:1px solid #E4E4E4;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:500;color:#636363;margin:0 14px 10px;}

/* MARKET */
.mkt-tabs-row{display:flex;overflow-x:auto;background:#fff;border-bottom:1px solid #E4E4E4;}
.mkt-tab{padding:12px 14px;font-size:13px;font-weight:600;color:#9E9E9E;white-space:nowrap;cursor:pointer;border-bottom:2px solid transparent;transition:color .14s,border-color .14s;flex-shrink:0;}
.mkt-tab.on{color:#0E0E0E;border-bottom-color:#0E0E0E;}
.mkt-cards{display:flex;flex-direction:column;gap:10px;padding:12px 12px 100px;}
.mkt-card{cursor:pointer;transition:transform .14s;border-radius:16px;overflow:hidden;background:#fff;box-shadow:var(--sh-sm);}
.mkt-card:active{transform:scale(.99);}
.mkt-img{width:100%;aspect-ratio:16/10;display:flex;align-items:center;justify-content:center;font-size:60px;background:linear-gradient(145deg,#F2F2F2,#ECECEC);position:relative;}
.mkt-fav{position:absolute;top:10px;right:10px;background:#fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:var(--sh-sm);border:none;cursor:pointer;}
.mkt-body{padding:13px 14px 10px;}
.mkt-name{font-family:var(--ff-d);font-size:16px;font-weight:700;color:#0E0E0E;letter-spacing:-.3px;}
.mkt-price{font-family:var(--ff-d);font-size:21px;font-weight:800;color:#1A56DB;margin-top:3px;}
.mkt-specs{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;}
.mkt-spec{font-size:12px;color:#636363;display:flex;align-items:center;gap:3px;}
.mkt-foot{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid #F2F2F2;}

/* MARKET DETAIL */
.mdet-hero{width:100%;aspect-ratio:16/10;display:flex;align-items:center;justify-content:center;font-size:90px;background:linear-gradient(145deg,#F2F2F2,#ECECEC);}
.mdet-body{padding:18px 16px 120px;}
.mdet-specs-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0;}
.mdet-spec{background:#F2F2F2;border-radius:12px;padding:11px 13px;}
.mdet-spec-lbl{font-size:10px;color:#9E9E9E;font-weight:700;text-transform:uppercase;letter-spacing:.5px;}
.mdet-spec-val{font-size:15px;font-weight:700;margin-top:3px;}
.mdet-seller{display:flex;align-items:center;gap:11px;padding:14px 0;border-top:1px solid #E4E4E4;border-bottom:1px solid #E4E4E4;margin:16px 0;}
.mdet-cta{position:fixed;bottom:0;left:0;right:0;background:#fff;padding:12px 14px;padding-bottom:calc(12px + var(--sb));border-top:1px solid #E4E4E4;display:flex;gap:10px;z-index:60;}

/* GARAGE */
.gh-card{background:#0E0E0E;border-radius:20px;margin:12px;padding:24px 20px;position:relative;overflow:hidden;}
.gh-card::before{content:'🏎️';position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:72px;opacity:.08;pointer-events:none;}
.car-list{display:flex;flex-direction:column;gap:10px;padding:0 12px 100px;}
.car-card{border-radius:16px;overflow:hidden;background:#fff;box-shadow:var(--sh-sm);cursor:pointer;}
.car-card:active{transform:scale(.99);}
.car-img{width:100%;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;font-size:56px;position:relative;overflow:hidden;}
.car-body{padding:13px 14px 14px;}
.car-name{font-family:var(--ff-d);font-size:16px;font-weight:700;letter-spacing:-.3px;}
.car-sub{font-size:13px;color:#9E9E9E;margin-top:2px;}
.car-pills{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px;}
.car-pill{font-size:12px;color:#636363;background:#F2F2F2;padding:4px 10px;border-radius:20px;}
.car-acts{display:flex;gap:8px;margin-top:11px;}

/* PROFILE */
.prof-cover{height:172px;position:relative;flex-shrink:0;margin-bottom:42px;margin-top:-1px;}
.prof-cover-bg{position:absolute;inset:0;background:linear-gradient(135deg,#0a0a18,#162240,#091528);}
.prof-cover-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 25% 75%,rgba(26,86,219,.4) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(245,158,11,.15) 0%,transparent 45%);}
.prof-av{position:absolute;bottom:-42px;left:18px;border:4px solid #fff;border-radius:50%;box-shadow:var(--sh-md);z-index:2;}
.prof-cover-acts{position:absolute;bottom:14px;right:14px;display:flex;gap:8px;z-index:2;}
.prof-info{padding:12px 18px 16px;background:#fff;}
.prof-name{font-family:var(--ff-d);font-size:21px;font-weight:800;letter-spacing:-.5px;}
.prof-handle{font-size:13px;color:#9E9E9E;margin-top:2px;}
.prof-bio{font-size:14px;color:#2A2A2A;line-height:1.55;margin-top:9px;}
.prof-stats{display:grid;grid-template-columns:repeat(4,1fr);margin-top:14px;border:1px solid #E4E4E4;border-radius:14px;overflow:hidden;}
.prof-stat{padding:11px 4px;text-align:center;border-right:1px solid #E4E4E4;}
.prof-stat:last-child{border-right:none;}
.prof-sv{font-family:var(--ff-d);font-size:16px;font-weight:800;}
.prof-sl{font-size:10px;color:#9E9E9E;margin-top:1px;}
.prof-tabs{display:flex;border-bottom:1px solid #E4E4E4;background:#fff;margin-top:0;}
.prof-tab{flex:1;padding:12px 6px;text-align:center;font-size:13px;font-weight:600;color:#9E9E9E;cursor:pointer;border-bottom:2px solid transparent;transition:color .14s,border-color .14s;}
.prof-tab.on{color:#0E0E0E;border-bottom-color:#0E0E0E;}
.prof-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;}
.prof-thumb{aspect-ratio:1;background:#F2F2F2;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;}

/* CHAT */
.chat-row{display:flex;align-items:center;gap:12px;padding:13px 14px;border-bottom:1px solid #F2F2F2;cursor:pointer;transition:background .12s;}
.chat-row:active{background:#F2F2F2;}
.chat-info{flex:1;min-width:0;}
.chat-name{font-size:15px;font-weight:600;}
.chat-prev{font-size:13px;color:#9E9E9E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;}
.chat-meta{display:flex;flex-direction:column;align-items:flex-end;gap:4px;}
.chat-unread{background:#1A56DB;color:#fff;font-size:11px;font-weight:700;border-radius:11px;padding:2px 7px;}
.msgs-area{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch;}
.msg-row{display:flex;gap:7px;align-items:flex-end;}
.msg-row.me{flex-direction:row-reverse;}
.bubble{max-width:74%;padding:10px 13px;border-radius:18px;font-size:15px;line-height:1.5;}
.bubble.them{background:#F2F2F2;color:#0E0E0E;border-bottom-left-radius:5px;}
.bubble.me{background:#0E0E0E;color:#fff;border-bottom-right-radius:5px;}
.msg-ts{font-size:11px;color:#9E9E9E;}
.chat-inp-row{flex-shrink:0;display:flex;gap:9px;align-items:center;padding:10px 12px;padding-bottom:calc(10px + var(--sb));background:#fff;border-top:1px solid #E4E4E4;}
.chat-inp{flex:1;padding:10px 15px;border-radius:22px;border:1.5px solid #E4E4E4;font-size:15px;outline:none;background:#fff;}
.chat-inp:focus{border-color:#1A56DB;}

/* AI */
.ai-panel{background:#0E0E0E;border-radius:20px;margin:12px;padding:22px;position:relative;overflow:hidden;}
.ai-panel::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 85% 10%,rgba(26,86,219,.35) 0%,transparent 55%),radial-gradient(ellipse at 15% 90%,rgba(245,158,11,.14) 0%,transparent 50%);}
.ai-in{position:relative;z-index:1;}
.ai-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.28);color:#F59E0B;border-radius:20px;padding:4px 11px;font-size:12px;font-weight:600;margin-bottom:10px;}
.ai-title{font-family:var(--ff-d);font-size:19px;font-weight:800;color:#fff;letter-spacing:-.4px;}
.ai-sub{font-size:13px;color:rgba(255,255,255,.4);margin-top:3px;}
.ai-form{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:16px;}
.ai-inp{padding:10px 12px;border-radius:10px;border:1.5px solid rgba(255,255,255,.1);background:rgba(255,255,255,.07);color:#fff;font-size:14px;font-family:var(--ff-b);outline:none;width:100%;}
.ai-inp::placeholder{color:rgba(255,255,255,.28);}
.ai-inp:focus{border-color:rgba(255,255,255,.28);}
.ai-full{grid-column:1/-1;}
.ai-result{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:16px;margin-top:14px;animation:fadeUp .35s ease;}
@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.ai-price{font-family:var(--ff-d);font-size:26px;font-weight:800;color:#F59E0B;}
.ai-factors{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px;}
.ai-factor{background:rgba(255,255,255,.04);border-radius:8px;padding:9px 10px;}
.ai-fl{font-size:10px;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.5px;font-weight:700;}
.ai-fv{font-size:13px;font-weight:700;margin-top:2px;}
.ai-fv.up{color:#4ade80;} .ai-fv.dn{color:#f87171;} .ai-fv.nu{color:rgba(255,255,255,.75);}
.ai-insight{font-size:13px;color:rgba(255,255,255,.45);line-height:1.6;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.07);}
.ai-dots{display:flex;gap:6px;padding:14px 0;align-items:center;}
.ai-dot{width:7px;height:7px;border-radius:50%;background:#1A56DB;animation:pulse 1.1s ease infinite;}
.ai-dot:nth-child(2){animation-delay:.18s;} .ai-dot:nth-child(3){animation-delay:.36s;}
@keyframes pulse{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.2)}}

/* MAP */
.map-wrap{margin:12px;border-radius:20px;overflow:hidden;background:#0f172a;position:relative;}
.map-area{height:300px;position:relative;overflow:hidden;}
.map-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(26,86,219,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(26,86,219,.1) 1px,transparent 1px);background-size:34px 34px;}
.m-pin{position:absolute;transform:translate(-50%,-100%);cursor:pointer;z-index:10;transition:transform .14s;}
.m-pin:active{transform:translate(-50%,-100%) scale(.9);}
.m-bubble{background:#fff;border-radius:9px;padding:6px 10px;box-shadow:var(--sh-md);white-space:nowrap;position:relative;}
.m-bubble::after{content:'';position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);border:6px solid transparent;border-bottom:none;border-top-color:#fff;}
.m-pin.dealer .m-bubble{background:#0f172a;border:2px solid #F59E0B;}
.m-pin.dealer .m-bubble::after{border-top-color:#0f172a;}
.m-price{font-family:var(--ff-d);font-size:12px;font-weight:800;color:#1A56DB;}
.m-car{font-size:10px;color:#9E9E9E;margin-top:1px;}
.m-pin.dealer .m-price{color:#F59E0B;}
.m-pin.dealer .m-car{color:rgba(255,255,255,.45);}
.map-popup{position:absolute;bottom:12px;left:12px;right:12px;background:#fff;border-radius:14px;padding:13px;z-index:20;box-shadow:var(--sh-lg);animation:fadeUp .18s ease;}

/* DASHBOARD */
.dash-stats{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:12px 12px 0;}
.dash-sc{padding:16px 14px;border-radius:16px;}
.dash-si{font-size:22px;margin-bottom:8px;}
.dash-sv{font-family:var(--ff-d);font-size:22px;font-weight:800;letter-spacing:-.5px;}
.dash-sl{font-size:12px;color:#9E9E9E;margin-top:2px;}
.dash-ch{font-size:12px;font-weight:600;margin-top:5px;}
.clr-up{color:#16A34A;} .clr-dn{color:#DC2626;}
.bar-chart-wrap{margin:10px 12px;padding:16px;background:#fff;border-radius:16px;box-shadow:var(--sh-sm);}
.bar-title{font-family:var(--ff-d);font-size:14px;font-weight:700;margin-bottom:14px;}
.bar-chart{display:flex;align-items:flex-end;gap:5px;height:110px;}
.bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;}
.bar{width:100%;border-radius:4px 4px 0 0;transition:height .5s cubic-bezier(.4,0,.2,1);}
.bar-lbl{font-size:9px;color:#9E9E9E;font-weight:600;}

/* DEALER */
.dealer-hero{background:#0E0E0E;border-radius:20px;margin:12px;padding:22px;position:relative;overflow:hidden;}
.dealer-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 90% 10%,rgba(245,158,11,.22) 0%,transparent 55%),radial-gradient(ellipse at 10% 90%,rgba(26,86,219,.18) 0%,transparent 50%);}
.dealer-in{position:relative;z-index:1;}
.dv-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(245,158,11,.16);border:1px solid rgba(245,158,11,.28);color:#F59E0B;border-radius:20px;padding:4px 11px;font-size:12px;font-weight:700;margin-bottom:11px;}
.dealer-name{font-family:var(--ff-d);font-size:24px;font-weight:800;color:#fff;letter-spacing:-.8px;}
.dealer-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:16px;background:rgba(255,255,255,.05);border-radius:12px;overflow:hidden;}
.dealer-sc{padding:10px 6px;text-align:center;border-right:1px solid rgba(255,255,255,.07);}
.dealer-sc:last-child{border-right:none;}
.dealer-sv{font-family:var(--ff-d);font-size:18px;font-weight:800;color:#fff;}
.dealer-sl{font-size:10px;color:rgba(255,255,255,.3);margin-top:2px;}

/* REP */
.rep-top{display:flex;gap:14px;align-items:center;padding:16px 14px;}
.rep-ring{width:80px;height:80px;border-radius:50%;background:conic-gradient(#1A56DB 0deg 306deg,#E4E4E4 306deg);position:relative;flex-shrink:0;}
.rep-inner{position:absolute;inset:5px;background:#fff;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.rep-num{font-family:var(--ff-d);font-size:20px;font-weight:800;}
.rep-sub{font-size:9px;color:#9E9E9E;font-weight:600;text-transform:uppercase;}
.rep-badges{display:flex;gap:8px;flex-wrap:wrap;padding:0 14px 14px;}
.rep-badge{display:flex;align-items:center;gap:5px;padding:6px 11px;border-radius:20px;font-size:12px;font-weight:600;border:1.5px solid #E4E4E4;}
.rbar-row{display:flex;align-items:center;gap:8px;margin-bottom:7px;}
.rbar-track{flex:1;height:5px;background:#E4E4E4;border-radius:3px;overflow:hidden;}
.rbar-fill{height:100%;background:#F59E0B;border-radius:3px;transition:width .7s cubic-bezier(.4,0,.2,1);}
.review-card{padding:14px;border-bottom:1px solid #F2F2F2;}
.review-head{display:flex;align-items:center;gap:10px;margin-bottom:9px;}

/* NOTIF */
.notif-row{display:flex;align-items:center;gap:12px;padding:13px 14px;border-bottom:1px solid #F2F2F2;cursor:pointer;}
.notif-row:active{background:#F2F2F2;}
.notif-ew{position:relative;}
.notif-eb{position:absolute;bottom:-2px;right:-4px;background:#fff;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;font-size:10px;box-shadow:var(--sh-sm);}
.notif-txt{font-size:14px;color:#2A2A2A;flex:1;line-height:1.4;}
.notif-txt strong{color:#0E0E0E;}
.notif-t{font-size:11px;color:#9E9E9E;white-space:nowrap;}

/* EMPTY */
.empty{text-align:center;padding:56px 20px;}
.empty-ico{font-size:48px;opacity:.28;margin-bottom:12px;}
.empty-title{font-family:var(--ff-d);font-size:17px;font-weight:700;color:#636363;}
.empty-sub{font-size:13px;color:#9E9E9E;margin-top:5px;}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const AVC = ["#6366f1","#f59e0b","#10b981","#ef4444","#8b5cf6","#ec4899","#0ea5e9","#84cc16"];
const avBg = i => AVC[i % AVC.length];
const fmt = n => n >= 1000 ? (n/1000).toFixed(1)+"k" : String(n);
const fmtP = p => p.toLocaleString("es-ES") + " €";

const USERS = [
  {id:1,name:"Carlos Méndez",handle:"carlos_mendez",bio:"GTR Owner 🏎️ | Trackday addict | Madrid",loc:"Madrid",followers:4821,following:312,posts:187,likes:12400,bi:0,type:"user",rating:4.8,reviews:23},
  {id:2,name:"Laura Vidal",handle:"lauravidal_cars",bio:"JDM lover 🇯🇵 | Drift instructor | Barcelona",loc:"Barcelona",followers:9320,following:198,posts:304,likes:38200,bi:1,type:"user",rating:4.9,reviews:41},
  {id:3,name:"Miguel Torres",handle:"migue_wrench",bio:"Mecánico clásicos 🔧 | Restauraciones",loc:"Sevilla",followers:2100,following:420,posts:96,likes:6300,bi:2,type:"user",rating:4.6,reviews:18},
  {id:10,name:"AutoElite Madrid",handle:"autoelite_mad",bio:"Concesionario premium · +500 vehículos",loc:"Madrid",followers:18400,following:120,posts:890,likes:142000,bi:6,type:"dealer",rating:4.7,reviews:312,di:{since:2008,stock:127,sold:1840,brands:["BMW","Porsche","Audi"],warranty:"2 años",finance:true}},
  {id:11,name:"JDM Import España",handle:"jdm_import_es",bio:"Importación directa de Japón 🇯🇵",loc:"Valencia",followers:31200,following:89,posts:2100,likes:287000,bi:3,type:"dealer",rating:4.9,reviews:687,di:{since:2014,stock:43,sold:3210,brands:["Nissan","Toyota","Honda","Mazda"],warranty:"1 año",finance:false}},
];
const ME = USERS[0];

const CARS = [
  {id:1,uid:1,make:"Nissan",model:"GT-R R35",year:2012,engine:"3.8L Twin Turbo V6",power:"550 CV",km:"62,000 km",mods:"Tomei exhaust, Nismo suspension, Enkei RP-F1",status:"modified",emoji:"🏎️",color:"#1a1a2e"},
  {id:2,uid:1,make:"Toyota",model:"Supra MK4",year:1997,engine:"3.0L 2JZ-GTE",power:"320 CV",km:"98,000 km",mods:"",status:"stock",emoji:"🚗",color:"#2d1b69"},
];

const LISTINGS = [
  {id:1,uid:2,make:"Mazda",model:"RX-7 FD",year:1993,price:34500,km:145000,loc:"Barcelona",fuel:"Gasolina",gearbox:"Manual",cond:"Modificado",feat:true,sold:false,emoji:"🔥",desc:"RX-7 FD excepcional. BN Sports kit, Brembo, coilovers Ohlins."},
  {id:2,uid:3,make:"BMW",model:"M3 E46",year:2003,price:28000,km:187000,loc:"Sevilla",fuel:"Gasolina",gearbox:"Manual",cond:"Restaurado",feat:true,sold:false,emoji:"🐻",desc:"Restauración completa. Motor S54 reconstruido."},
  {id:3,uid:10,make:"Porsche",model:"911 GT3",year:2021,price:189000,km:8200,loc:"Madrid",fuel:"Gasolina",gearbox:"PDK",cond:"Casi nuevo",feat:true,sold:false,emoji:"🏆",desc:"911 GT3 Touring. Garantía oficial 2 años.",dealer:true,did:10},
  {id:4,uid:11,make:"Nissan",model:"Skyline R34 GTR",year:2001,price:95000,km:62000,loc:"Valencia",fuel:"Gasolina",gearbox:"Manual",cond:"Original",feat:true,sold:false,emoji:"🇯🇵",desc:"R34 importado Japón. Papeles en regla.",dealer:true,did:11},
  {id:5,uid:1,make:"Honda",model:"Civic Type R FK8",year:2019,price:36000,km:28000,loc:"Madrid",fuel:"Gasolina",gearbox:"Manual",cond:"Bueno",feat:false,sold:false,emoji:"🔴",desc:"Type R en perfecto estado. Solo uso en carretera."},
];

const POSTS_INIT = [
  {id:1,uid:2,cid:null,cap:"Track day en Circuit de Catalunya 🏁 La RX-7 sonando de escándalo. Nadie duerme.",likes:1842,comments:47,time:"2h",liked:false,saved:false,emoji:"🔥"},
  {id:2,uid:1,cid:1,cap:"Tomei catback instalado. Los vecinos ya me han mandado notas 😅 sin arrepentimientos.",likes:924,comments:31,time:"5h",liked:true,saved:false,emoji:"🏎️"},
  {id:3,uid:10,cid:null,cap:"🆕 Acaba de llegar el 911 GT3 Touring. Ven a verlo esta semana en nuestro showroom en Madrid.",likes:3210,comments:128,time:"8h",liked:false,saved:false,emoji:"🏆",dealer:true},
  {id:4,uid:3,cid:null,cap:"E46 M3 restauración finalizada 🔧 3 meses de trabajo. S54 reconstruido. Vale cada céntimo.",likes:2100,comments:89,time:"1d",liked:false,saved:false,emoji:"🔩"},
];

const MSGS_INIT = {
  2:[{f:2,t:"Hola! Vi el GT-R, ¿sigue disponible?",ts:"10:32"},{f:1,t:"No está en venta de momento 😅",ts:"10:35"},{f:2,t:"¿Y la Supra?",ts:"10:38"}],
  3:[{f:3,t:"¿Conoces algún buen mecánico de turbo en Madrid?",ts:"Ayer"},{f:1,t:"Sí! Juan en Getafe. Te paso el contacto",ts:"Ayer"}],
  10:[{f:10,t:"¡Hola! Tenemos el 911 GT3 que viste. ¿Visita esta semana?",ts:"2h"},{f:10,t:"Disponible lunes a viernes 🏆",ts:"2h"}],
};

const MAP_PINS = [
  {id:1,x:"27%",y:"34%",price:34500,car:"Mazda RX-7",dealer:false},
  {id:2,x:"47%",y:"50%",price:28000,car:"BMW M3 E46",dealer:false},
  {id:3,x:"61%",y:"26%",price:189000,car:"Porsche 911 GT3",dealer:true,dn:"AutoElite"},
  {id:4,x:"34%",y:"63%",price:95000,car:"Nissan R34 GTR",dealer:true,dn:"JDM Import"},
  {id:5,x:"74%",y:"53%",price:22000,car:"Evo IX",dealer:false},
];

const DASH_DATA = [180,240,310,280,420,390,510,480,620,580,700,665];
const DASH_M = ["E","F","M","A","M","J","J","A","S","O","N","D"];

// ─── SMALL HELPERS ────────────────────────────────────────────────────────────
function Av({user, size=40, style={}}) {
  const bg = avBg(user?.bi ?? 0);
  const ini = user ? user.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase() : "?";
  return <div className="av" style={{width:size,height:size,background:bg,fontSize:size*.37,...style}}>{ini}</div>;
}

function Stars({r=5, size=14}) {
  const full = Math.floor(r);
  return <span style={{color:C.gold,fontSize:size,letterSpacing:1}}>{"★".repeat(full)}{"☆".repeat(5-full)}</span>;
}

function ToastStack({toasts}) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast t-${t.type||"dk"}`}>
          <span>{t.type==="green"?"✓":t.type==="red"?"✕":t.type==="gold"?"🏢":"ℹ"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function AuthScreen({onLogin}) {
  const [mode, setMode] = useState("login");
  const [atype, setAtype] = useState("user");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="auth-root">
      <div className="auth-hero">
        <div className="auth-hero-inner">
          <div className="auth-brand">Car<em>Social</em></div>
          <div className="auth-hl">La red social<br/><span>del motor.</span></div>
          <div className="auth-chips">
            {["🏎️ Feed","🚗 Garaje","🛒 Mercado","🤖 IA","🏢 Dealers"].map(c =>
              <span key={c} className="auth-chip">{c}</span>
            )}
          </div>
        </div>
      </div>

      <div className="auth-body">
        <div className="auth-form-title">
          {mode === "login" ? "Bienvenido 👋" : "Crear cuenta 🏎️"}
        </div>
        <div className="auth-form-sub">
          {mode === "login" ? "Entra y sigue la acción" : "Elige cómo quieres unirte"}
        </div>

        {mode === "register" && (
          <>
            <div className="acc-grid">
              <div className={`acc-card ${atype==="user" ? "sel" : ""}`} onClick={() => setAtype("user")}>
                <div className="acc-ico">👤</div>
                <div className="acc-lbl">Particular</div>
                <div className="acc-sub">Compra y vende</div>
              </div>
              <div className={`acc-card ${atype==="dealer" ? "sel-d" : ""}`} onClick={() => setAtype("dealer")}>
                <div className="acc-ico">🏢</div>
                <div className="acc-lbl">Concesionario</div>
                <div className="acc-sub">Stock y leads</div>
              </div>
            </div>
            <div className="inp-g">
              <label className="inp-lbl">{atype === "dealer" ? "Nombre del concesionario" : "Nombre completo"}</label>
              <input className="inp" placeholder={atype === "dealer" ? "AutoElite Madrid" : "Carlos García"} value={name} onChange={e=>setName(e.target.value)}/>
            </div>
          </>
        )}

        <div className="inp-g">
          <label className="inp-lbl">Email</label>
          <input className="inp" type="email" placeholder="tu@email.com" value={email} onChange={e=>setEmail(e.target.value)}/>
        </div>
        <div className="inp-g">
          <label className="inp-lbl">Contraseña</label>
          <input className="inp" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)}/>
        </div>

        {atype === "dealer" && mode === "register" && (
          <div style={{background:C.goldL,border:"1px solid #fcd34d",borderRadius:R.sm,padding:"11px 13px",marginBottom:13,fontSize:13,color:"#92400e",display:"flex",gap:8}}>
            <span>🏢</span><span>Tu cuenta dealer será verificada en 24-48h tras el registro.</span>
          </div>
        )}

        <button
          className={`btn btn-lg ${atype==="dealer" && mode==="register" ? "btn-gold" : "btn-dk"}`}
          style={{width:"100%", marginTop:4}}
          onClick={() => onLogin(atype)}
        >
          {mode === "login" ? "Entrar →" : "Crear cuenta →"}
        </button>

        <div className="divider"><span>o</span></div>
        <button className="btn btn-light btn-md" style={{width:"100%"}}>🌐 Continuar con Google</button>

        <div className="auth-switch">
          {mode === "login"
            ? <><span>¿Sin cuenta? </span><a onClick={() => setMode("register")}>Regístrate gratis</a></>
            : <a onClick={() => setMode("login")}>Ya tengo cuenta</a>
          }
        </div>
      </div>
    </div>
  );
}

// ─── FEED ─────────────────────────────────────────────────────────────────────
function FeedScreen({posts, setPosts, cars, toast}) {
  const toggleLike = id => setPosts(ps => ps.map(p => p.id===id ? {...p, liked:!p.liked, likes:p.liked ? p.likes-1 : p.likes+1} : p));
  const toggleSave = id => { setPosts(ps => ps.map(p => p.id===id ? {...p, saved:!p.saved} : p)); toast("📌 Guardado","green"); };

  const stories = [{uid:2,seen:false},{uid:3,seen:false},{uid:10,seen:false},{uid:1,seen:true}];

  return (
    <div style={{paddingBottom:80}}>
      {/* Stories */}
      <div className="stories">
        {stories.map(s => {
          const u = USERS.find(x => x.id===s.uid);
          return (
            <div key={s.uid} className="story">
              <div className={`s-ring ${s.seen ? "seen" : ""}`}>
                <div className="s-inner"><Av user={u} size={52}/></div>
              </div>
              <span className="s-name">{u?.name.split(" ")[0]}</span>
            </div>
          );
        })}
      </div>

      {/* Posts */}
      {posts.map(post => {
        const user = USERS.find(u => u.id===post.uid);
        const car = post.cid ? cars.find(c => c.id===post.cid) : null;
        return (
          <div key={post.id} className="post">
            <div className="post-head">
              <Av user={user} size={38}/>
              <div style={{flex:1,minWidth:0}}>
                <div className="post-uname">
                  {user?.name}
                  {user?.type==="dealer" && <span className="tag tag-dealer" style={{marginLeft:6}}>🏢</span>}
                </div>
                <div className="post-time">@{user?.handle} · {post.time}</div>
              </div>
              <button className="btn btn-ghost btn-ico-sm" style={{fontSize:16,color:C.g4}}>•••</button>
            </div>

            <div className="post-img">{post.emoji}</div>

            <div className="post-acts">
              <button className={`pab ${post.liked ? "liked" : ""}`} onClick={() => toggleLike(post.id)}>
                {post.liked ? "❤️" : "🤍"} {fmt(post.likes)}
              </button>
              <button className="pab">💬 {post.comments}</button>
              <button className={`pab ${post.saved ? "saved" : ""}`} onClick={() => toggleSave(post.id)}>
                {post.saved ? "🔖" : "🔖"} {post.saved ? "Guardado" : "Guardar"}
              </button>
              <button className="pab" style={{marginLeft:"auto"}}>↗️</button>
            </div>

            {car && <div className="post-pill">🚗 {car.make} {car.model}</div>}
            <div className="post-cap">
              <strong>{user?.name.split(" ")[0]}</strong>{" "}{post.cap}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── MARKET ───────────────────────────────────────────────────────────────────
function MarketScreen({listings, toast, push}) {
  const [tab, setTab] = useState("dest");
  const [favs, setFavs] = useState(new Set());
  const [mapPin, setMapPin] = useState(null);

  const tabs = [
    {id:"dest",l:"🔥 Destacados"},{id:"part",l:"👤 Particulares"},
    {id:"deal",l:"🏢 Dealers"},{id:"mapa",l:"🗺️ Mapa"},
    {id:"ia",l:"🤖 Tasar"},{id:"favs",l:"⭐ Favoritos"},
  ];

  const filtered = listings.filter(l => {
    if (tab==="favs") return favs.has(l.id);
    if (tab==="deal") return l.dealer;
    if (tab==="part") return !l.dealer;
    if (tab==="dest") return l.feat;
    return true;
  });

  const toggleFav = (e, id) => {
    e.stopPropagation();
    setFavs(f => { const n=new Set(f); n.has(id) ? n.delete(id) : n.add(id); return n; });
    toast(favs.has(id) ? "Eliminado de favoritos" : "⭐ Guardado","green");
  };

  return (
    <div style={{paddingBottom:80}}>
      <div className="mkt-tabs-row">
        {tabs.map(t => <div key={t.id} className={`mkt-tab ${tab===t.id ? "on" : ""}`} onClick={() => setTab(t.id)}>{t.l}</div>)}
      </div>

      {tab === "mapa" && (
        <div>
          <div className="map-wrap">
            <div className="map-area">
              <div className="map-grid"/>
              <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 50%,rgba(26,86,219,.04) 0%,transparent 70%)"}}/>
              <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:11,color:"rgba(255,255,255,.08)",fontFamily:"var(--ff-d)",fontWeight:700,letterSpacing:2,textTransform:"uppercase",pointerEvents:"none"}}>ESPAÑA</div>
              {MAP_PINS.map(pin => (
                <div key={pin.id} className={`m-pin ${pin.dealer ? "dealer" : ""}`} style={{left:pin.x,top:pin.y}} onClick={() => setMapPin(mapPin?.id===pin.id ? null : pin)}>
                  <div className="m-bubble">
                    <div className="m-price">{fmtP(pin.price)}</div>
                    <div className="m-car">{pin.car}</div>
                  </div>
                </div>
              ))}
              {mapPin && (
                <div className="map-popup">
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                    <div>
                      <div style={{fontFamily:"var(--ff-d)",fontWeight:800,fontSize:15}}>{mapPin.car}</div>
                      {mapPin.dealer && <div style={{fontSize:11,color:C.gold,marginTop:2}}>🏢 {mapPin.dn}</div>}
                    </div>
                    <button className="btn btn-ghost btn-ico-sm" style={{fontSize:13}} onClick={() => setMapPin(null)}>✕</button>
                  </div>
                  <div style={{fontFamily:"var(--ff-d)",fontSize:20,fontWeight:800,color:C.accent,margin:"6px 0 10px"}}>{fmtP(mapPin.price)}</div>
                  <button className="btn btn-dk btn-sm" style={{width:"100%"}} onClick={() => { toast("💬 Abriendo contacto...","green"); setMapPin(null); }}>
                    Ver anuncio →
                  </button>
                </div>
              )}
            </div>
            <div style={{padding:"10px 14px",display:"flex",gap:14,fontSize:12,color:"rgba(255,255,255,.35)"}}>
              <span style={{color:C.accent}}>● {MAP_PINS.filter(p=>!p.dealer).length} particulares</span>
              <span style={{color:C.gold}}>● {MAP_PINS.filter(p=>p.dealer).length} concesionarios</span>
            </div>
          </div>
        </div>
      )}

      {tab === "ia" && <AIPanel toast={toast}/>}

      {!["mapa","ia"].includes(tab) && (
        filtered.length === 0 ? (
          <div className="empty"><div className="empty-ico">⭐</div><div className="empty-title">Sin resultados</div><div className="empty-sub">Prueba otra pestaña</div></div>
        ) : (
          <div className="mkt-cards">
            {filtered.map(l => {
              const seller = USERS.find(u => u.id===l.uid);
              return (
                <div key={l.id} className="mkt-card" onClick={() => push("mdet", {lid:l.id})}>
                  <div className="mkt-img">
                    <span>{l.emoji}</span>
                    {l.dealer && <div style={{position:"absolute",top:10,left:10,background:C.gold,color:"#1a0f00",fontSize:11,fontWeight:800,padding:"4px 10px",borderRadius:20}}>🏢 DEALER</div>}
                    {l.feat && !l.dealer && <div style={{position:"absolute",top:10,left:10,background:C.accentL,color:C.accent,fontSize:11,fontWeight:800,padding:"4px 10px",borderRadius:20}}>⭐ DEST.</div>}
                    <button className="mkt-fav" onClick={e => toggleFav(e,l.id)}>{favs.has(l.id) ? "❤️" : "🤍"}</button>
                  </div>
                  <div className="mkt-body">
                    <div className="mkt-name">{l.year} {l.make} {l.model}</div>
                    <div className="mkt-price">{fmtP(l.price)}</div>
                    <div className="mkt-specs">
                      <span className="mkt-spec">🛣️ {l.km?.toLocaleString()} km</span>
                      <span className="mkt-spec">⛽ {l.fuel}</span>
                      <span className="mkt-spec">📍 {l.loc}</span>
                    </div>
                  </div>
                  <div className="mkt-foot">
                    <div style={{position:"relative"}}>
                      <Av user={seller} size={28}/>
                      {l.dealer && <div style={{position:"absolute",bottom:-2,right:-3,background:C.gold,borderRadius:"50%",width:13,height:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,border:"2px solid #fff"}}>🏢</div>}
                    </div>
                    <span style={{flex:1,fontSize:12,color:C.g5}}><strong style={{color:C.g7}}>{seller?.name}</strong></span>
                    <button className="btn btn-dk btn-xs" onClick={e => { e.stopPropagation(); toast("💬 Chat abierto","green"); }}>Contactar</button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}

// ─── MARKET DETAIL ────────────────────────────────────────────────────────────
function MarketDetailScreen({lid, toast, push}) {
  const l = LISTINGS.find(x => x.id===lid) || LISTINGS[0];
  const seller = USERS.find(u => u.id===l.uid);
  return (
    <div style={{paddingBottom:90}}>
      <div className="mdet-hero">{l.emoji}</div>
      <div className="mdet-body">
        <div style={{display:"flex",gap:7,marginBottom:10}}>
          <span className="tag tag-blue">{l.cond}</span>
          <span className="tag tag-gray">{l.fuel}</span>
          {l.dealer && <span className="tag tag-dealer">🏢 Dealer</span>}
        </div>
        <div style={{fontFamily:"var(--ff-d)",fontSize:22,fontWeight:800,letterSpacing:"-.6px"}}>{l.year} {l.make} {l.model}</div>
        <div style={{fontFamily:"var(--ff-d)",fontSize:30,fontWeight:800,color:C.accent,marginTop:5}}>{fmtP(l.price)}</div>
        <div className="mdet-specs-grid">
          {[["Kilometraje",l.km?.toLocaleString()+" km"],["Combustible",l.fuel],["Cambio",l.gearbox],["Ubicación",l.loc]].map(([lbl,val]) => (
            <div key={lbl} className="mdet-spec">
              <div className="mdet-spec-lbl">{lbl}</div>
              <div className="mdet-spec-val">{val}</div>
            </div>
          ))}
        </div>
        <p style={{fontSize:14,color:C.g7,lineHeight:1.65}}>{l.desc}</p>
        <div className="mdet-seller">
          <div style={{position:"relative"}}>
            <Av user={seller} size={44}/>
            {l.dealer && <div style={{position:"absolute",bottom:-1,right:-1,background:C.gold,borderRadius:"50%",width:16,height:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,border:"2px solid #fff"}}>🏢</div>}
          </div>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:15}}>{seller?.name}</div>
            <Stars r={seller?.rating||4.8} size={12}/>
            <span style={{fontSize:12,color:C.g4,marginLeft:5}}>{seller?.reviews} reseñas</span>
          </div>
          {l.dealer && <button className="btn btn-light btn-xs" onClick={() => push("dealer",{did:l.did})}>Ver dealer</button>}
        </div>
      </div>
      <div className="mdet-cta">
        <button className="btn btn-light btn-md" style={{flex:1}} onClick={() => toast("❤️ Guardado en favoritos","green")}>🤍 Guardar</button>
        <button className="btn btn-dk btn-md" style={{flex:2}} onClick={() => toast("💬 Chat con el vendedor","green")}>💬 Contactar</button>
      </div>
    </div>
  );
}

// ─── GARAGE ───────────────────────────────────────────────────────────────────
function GarageScreen({cars, setCars, toast}) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({make:"",model:"",year:"",power:"",engine:"",km:"",mods:"",status:"stock"});
  const myCars = cars.filter(c => c.uid===ME.id);
  const statusM = {
    stock:   {l:"Stock",    bg:"rgba(22,163,74,.85)"},
    modified:{l:"Modificado",bg:"rgba(217,119,6,.85)"},
    forsale: {l:"En venta", bg:"rgba(26,86,219,.85)"},
  };

  const addCar = () => {
    if (!form.make || !form.model) { toast("Marca y modelo son obligatorios","red"); return; }
    setCars(cs => [...cs, {
      id: Date.now(), uid: ME.id,
      make:form.make, model:form.model, year:parseInt(form.year)||2020,
      engine:form.engine||"—", power:form.power||"—", km:form.km||"—",
      mods:form.mods, status:form.status, emoji:"🚗", color:"#1a1a2e",
    }]);
    setShowAdd(false);
    toast("🚗 Coche añadido al garaje!","green");
  };

  return (
    <div style={{paddingBottom:80}}>
      {showAdd && (
        <div className="overlay" onClick={e => e.target===e.currentTarget && setShowAdd(false)}>
          <div className="sheet">
            <div className="sheet-handle"/>
            <div className="sheet-body">
              <div className="sheet-title">🚗 Añadir al garaje</div>
              {[["make","Marca *","Nissan"],["model","Modelo *","GT-R R35"],["year","Año","2012"],["power","Potencia","550 CV"],["engine","Motorización","3.8L Turbo"]].map(([k,l,ph]) => (
                <div key={k} className="inp-g">
                  <label className="inp-lbl">{l}</label>
                  <input className="inp" placeholder={ph} value={form[k]} onChange={e => setForm(f => ({...f,[k]:e.target.value}))}/>
                </div>
              ))}
              <div className="inp-g">
                <label className="inp-lbl">Kilometraje</label>
                <input className="inp" placeholder="62,000 km" value={form.km} onChange={e => setForm(f => ({...f,km:e.target.value}))}/>
              </div>
              <div className="inp-g">
                <label className="inp-lbl">Modificaciones</label>
                <textarea className="inp" placeholder="Escape, coilovers..." style={{minHeight:68,resize:"none"}} value={form.mods} onChange={e => setForm(f => ({...f,mods:e.target.value}))}/>
              </div>
              <div className="inp-g">
                <label className="inp-lbl">Estado</label>
                <select className="inp" value={form.status} onChange={e => setForm(f => ({...f,status:e.target.value}))}>
                  <option value="stock">Stock</option>
                  <option value="modified">Modificado</option>
                  <option value="forsale">En venta</option>
                </select>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button className="btn btn-light btn-md" style={{flex:1}} onClick={() => setShowAdd(false)}>Cancelar</button>
                <button className="btn btn-dk btn-md" style={{flex:2}} onClick={addCar}>Añadir coche</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="gh-card">
        <div style={{fontFamily:"var(--ff-d)",fontSize:24,fontWeight:800,color:C.white,letterSpacing:"-.7px"}}>Mi Garaje</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.3)",marginTop:3}}>Tu colección digital</div>
        <div style={{display:"flex",gap:22,marginTop:16}}>
          {[["Coches",myCars.length],["CV total",myCars.reduce((a,c)=>a+(parseInt(c.power)||0),0)],["Mods",myCars.filter(c=>c.status==="modified").length]].map(([l,v]) => (
            <div key={l}>
              <div style={{fontFamily:"var(--ff-d)",fontSize:22,fontWeight:800,color:C.white}}>{v}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.3)",marginTop:1}}>{l}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-gold btn-sm" style={{marginTop:18}} onClick={() => setShowAdd(true)}>+ Añadir coche</button>
      </div>

      {myCars.length === 0 ? (
        <div className="empty">
          <div className="empty-ico">🚗</div>
          <div className="empty-title">Garaje vacío</div>
          <div className="empty-sub">Añade tu primer coche</div>
          <button className="btn btn-dk btn-md" style={{marginTop:16}} onClick={() => setShowAdd(true)}>Añadir coche</button>
        </div>
      ) : (
        <div className="car-list">
          {myCars.map(car => {
            const st = statusM[car.status] || statusM.stock;
            return (
              <div key={car.id} className="car-card">
                <div className="car-img" style={{background:`linear-gradient(145deg,${car.color},${car.color}99)`}}>
                  <span>{car.emoji}</span>
                  <div style={{position:"absolute",bottom:9,left:9,background:st.bg,backdropFilter:"blur(8px)",color:"#fff",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20}}>{st.l}</div>
                  <div style={{position:"absolute",top:9,right:9,background:"rgba(0,0,0,.45)",backdropFilter:"blur(8px)",color:"#fff",fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:20}}>📸 {2+(car.id%3)}</div>
                </div>
                <div className="car-body">
                  <div className="car-name">{car.make} {car.model}</div>
                  <div className="car-sub">{car.year} · {car.engine}</div>
                  <div className="car-pills">
                    <span className="car-pill">⚡ {car.power}</span>
                    {car.km && <span className="car-pill">🛣️ {car.km}</span>}
                  </div>
                  {car.mods ? <div style={{marginTop:9,fontSize:12,color:C.g5,background:C.g1,padding:"6px 10px",borderRadius:R.xs}}>🔧 {car.mods}</div> : null}
                  <div className="car-acts">
                    <button className="btn btn-light btn-sm" style={{flex:1}}>📸 Fotos</button>
                    <button className="btn btn-light btn-sm" style={{flex:1}}>✏️ Editar</button>
                    <button className="btn btn-accent btn-sm">🤖 Tasar</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── PROFILE ──────────────────────────────────────────────────────────────────
function ProfileScreen({uid, push, cars, toast}) {
  const user = USERS.find(u => u.id===uid) || ME;
  const isMe = user.id === ME.id;
  const [following, setFollowing] = useState(false);
  const [tab, setTab] = useState("posts");
  const userPosts = POSTS_INIT.filter(p => p.uid===user.id);
  const userCars = cars.filter(c => c.uid===user.id);

  return (
    <div style={{paddingBottom:80,overflow:"visible"}}>
      <div className="prof-cover">
        <div className="prof-cover-bg"/>
        <div className="prof-cover-glow"/>
        <div className="prof-av"><Av user={user} size={76}/></div>
        <div className="prof-cover-acts">
          {isMe ? (
            <button className="btn btn-sm" style={{background:"rgba(255,255,255,.14)",color:"#fff",border:"1px solid rgba(255,255,255,.18)"}}>✏️ Editar</button>
          ) : (
            <>
              <button className={`btn btn-sm ${following ? "btn-following" : "btn-follow"}`} onClick={() => setFollowing(f=>!f)}>
                {following ? "✓ Siguiendo" : "+ Seguir"}
              </button>
              <button className="btn btn-sm" style={{background:"rgba(255,255,255,.14)",color:"#fff",border:"1px solid rgba(255,255,255,.18)"}} onClick={() => push("chat-detail",{uid:user.id})}>💬</button>
            </>
          )}
        </div>
      </div>

      <div className="prof-info">
        <div className="prof-name">
          {user.name}
          {user.type==="dealer" && <span className="tag tag-dealer" style={{marginLeft:7,fontSize:11}}>🏢</span>}
        </div>
        <div className="prof-handle">@{user.handle}{user.loc ? ` · 📍 ${user.loc}` : ""}</div>
        {user.bio && <div className="prof-bio">{user.bio}</div>}
        <div className="prof-stats">
          {[["Posts",user.posts],["Seg.",fmt(user.followers)],["Sig.",user.following],["❤️",fmt(user.likes)]].map(([l,v]) => (
            <div key={l} className="prof-stat">
              <div className="prof-sv">{v}</div>
              <div className="prof-sl">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="prof-tabs">
        {[["posts","📸 Posts"],["garage","🚗 Garaje"],["market","🛒 Anuncios"],["rep","⭐ Rep."]].map(([id,lbl]) => (
          <div key={id} className={`prof-tab ${tab===id ? "on" : ""}`} onClick={() => setTab(id)}>{lbl}</div>
        ))}
      </div>

      {tab === "posts" && (
        userPosts.length ? (
          <div className="prof-grid">
            {userPosts.map(p => <div key={p.id} className="prof-thumb">{p.emoji}</div>)}
          </div>
        ) : <div className="empty"><div className="empty-ico">📸</div><div className="empty-title">Sin posts</div></div>
      )}

      {tab === "garage" && (
        userCars.length ? (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:"12px 12px 80px"}}>
            {userCars.map(c => (
              <div key={c.id} className="card">
                <div style={{aspectRatio:"4/3",background:`linear-gradient(145deg,${c.color},${c.color}88)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34}}>{c.emoji}</div>
                <div style={{padding:"9px 11px"}}>
                  <div style={{fontFamily:"var(--ff-d)",fontSize:13,fontWeight:700}}>{c.make} {c.model}</div>
                  <div style={{fontSize:11,color:C.g4,marginTop:1}}>{c.year}</div>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="empty"><div className="empty-ico">🚗</div><div className="empty-title">Sin coches</div></div>
      )}

      {tab === "market" && (
        <div className="empty"><div className="empty-ico">🛒</div><div className="empty-title">Sin anuncios activos</div></div>
      )}

      {tab === "rep" && <ReputationSection user={user}/>}
    </div>
  );
}

// ─── REPUTATION SECTION ───────────────────────────────────────────────────────
function ReputationSection({user}) {
  const r = user.rating || 4.8;
  const mockReviews = [
    {from:USERS[1],r:5,text:"Excelente vendedor. Todo tal como se describía.",car:"Toyota Supra MK4",time:"hace 2 sem."},
    {from:USERS[2],r:5,text:"Transacción perfecta. Muy honesto, repetiría.",car:null,time:"hace 1 mes"},
  ];
  return (
    <div style={{paddingBottom:80}}>
      <div className="card" style={{margin:"12px 12px 10px"}}>
        <div className="rep-top">
          <div className="rep-ring">
            <div className="rep-inner"><div className="rep-num">{r}</div><div className="rep-sub">/ 5.0</div></div>
          </div>
          <div style={{flex:1}}>
            <Stars r={r} size={17}/>
            <div style={{fontSize:13,color:C.g4,marginTop:4}}>{user.reviews} valoraciones</div>
            <div style={{marginTop:10}}>
              {[["5★","72%"],["4★","18%"],["3★","6%"]].map(([s,pct]) => (
                <div key={s} className="rbar-row">
                  <span style={{fontSize:11,color:C.g4,width:24,textAlign:"right",flexShrink:0}}>{s}</span>
                  <div className="rbar-track"><div className="rbar-fill" style={{width:pct}}/></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="rep-badges">
        {[["✅","Verificado"],["⚡","Resp. rápida"],["🏆","Top vendedor"]].map(([i,l]) => (
          <div key={l} className="rep-badge"><span>{i}</span>{l}</div>
        ))}
      </div>
      {mockReviews.map((rv,i) => (
        <div key={i} className="review-card" style={{background:"#fff",margin:"0 12px 8px",borderRadius:14}}>
          <div className="review-head">
            <Av user={rv.from} size={36}/>
            <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14}}>{rv.from.name}</div><div style={{fontSize:11,color:C.g4}}>{rv.time}</div></div>
            <Stars r={rv.r} size={12}/>
          </div>
          <div style={{fontSize:14,color:C.g7,lineHeight:1.6}}>{rv.text}</div>
          {rv.car && <div style={{display:"inline-flex",alignItems:"center",gap:5,background:C.g1,borderRadius:8,padding:"3px 10px",fontSize:12,color:C.g5,marginTop:8}}>🚗 {rv.car}</div>}
        </div>
      ))}
      <div className="card" style={{margin:"0 12px",padding:16}}>
        <div style={{fontFamily:"var(--ff-d)",fontSize:15,fontWeight:700,marginBottom:11}}>Dejar valoración</div>
        <div style={{display:"flex",gap:5,marginBottom:11}}>
          {[1,2,3,4,5].map(s => <span key={s} style={{fontSize:26,cursor:"pointer",color:C.gold}}>★</span>)}
        </div>
        <textarea className="inp" placeholder="Tu experiencia..." style={{minHeight:68,resize:"none"}}/>
        <button className="btn btn-dk btn-md" style={{width:"100%",marginTop:10}}>Publicar</button>
      </div>
    </div>
  );
}

// ─── CHAT LIST ────────────────────────────────────────────────────────────────
function ChatListScreen({push, msgs}) {
  const chatUsers = USERS.filter(u => u.id !== ME.id);
  return (
    <div style={{paddingBottom:80}}>
      <div style={{padding:"10px 12px 8px",position:"relative"}}>
        <span className="sico">🔍</span>
        <input className="inp inp-search" placeholder="Buscar conversación..."/>
      </div>
      {chatUsers.map(u => {
        const ms = msgs[u.id] || [];
        const last = ms[ms.length-1];
        const unread = u.id===10 ? 2 : 0;
        return (
          <div key={u.id} className="chat-row" onClick={() => push("chat-detail",{uid:u.id})}>
            <div style={{position:"relative"}}>
              <Av user={u} size={48}/>
              {u.type==="dealer" && <div style={{position:"absolute",bottom:-1,right:-1,background:C.gold,borderRadius:"50%",width:15,height:15,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,border:"2px solid #fff"}}>🏢</div>}
            </div>
            <div className="chat-info">
              <div className="chat-name">{u.name}</div>
              <div className="chat-prev">{last ? last.t : "Iniciar conversación"}</div>
            </div>
            <div className="chat-meta">
              {last && <span style={{fontSize:11,color:C.g4}}>{last.ts}</span>}
              {unread > 0 && <span className="chat-unread">{unread}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── CHAT DETAIL ──────────────────────────────────────────────────────────────
function ChatDetailScreen({uid, msgs, setMsgs}) {
  const user = USERS.find(u => u.id===uid);
  const [inp, setInp] = useState("");
  const endRef = useRef();
  const myMsgs = msgs[uid] || [];

  useEffect(() => { endRef.current?.scrollIntoView({behavior:"smooth"}); }, [myMsgs]);

  const send = () => {
    if (!inp.trim()) return;
    const msg = {f:ME.id, t:inp, ts:new Date().toLocaleTimeString("es",{hour:"2-digit",minute:"2-digit"})};
    setMsgs(m => ({...m, [uid]:[...(m[uid]||[]), msg]}));
    setInp("");
  };

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div className="msgs-area">
        {myMsgs.map((msg,i) => (
          <div key={i} className={`msg-row ${msg.f===ME.id ? "me" : ""}`}>
            {msg.f !== ME.id && <Av user={user} size={28}/>}
            <div className={`bubble ${msg.f===ME.id ? "me" : "them"}`}>{msg.t}</div>
            <span className="msg-ts">{msg.ts}</span>
          </div>
        ))}
        <div ref={endRef}/>
      </div>
      <div className="chat-inp-row">
        <button className="btn btn-ghost btn-ico-sm" style={{fontSize:18}}>📎</button>
        <input className="chat-inp" placeholder="Escribe un mensaje..." value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key==="Enter" && send()}/>
        <button className="btn btn-dk btn-ico" onClick={send} disabled={!inp.trim()} style={{opacity:inp.trim()?1:.4}}>➤</button>
      </div>
    </div>
  );
}

// ─── AI PANEL ─────────────────────────────────────────────────────────────────
function AIPanel({toast}) {
  const [form, setForm] = useState({make:"",model:"",year:"",km:"",cond:"Bueno"});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  const run = async () => {
    if (!form.make || !form.model || !form.year) { toast("Completa marca, modelo y año","red"); return; }
    setLoading(true); setResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:700,
          messages:[{role:"user",content:`Eres tasador de coches en España. Valora: ${form.make} ${form.model} ${form.year}, ${form.km||"km desconocido"}, estado: ${form.cond}. Responde SOLO JSON sin markdown: {"min":NUM,"max":NUM,"mid":NUM,"trend":"up|down|neutral","demand":"string","insight":"2-3 frases","factors":[{"label":"string","value":"string","impact":"up|down|neutral"}]}`}]
        })
      });
      const d = await res.json();
      const raw = d.content?.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
      setResult(JSON.parse(raw));
    } catch {
      setResult({min:18000,max:35000,mid:26000,trend:"up",demand:"Alta",
        insight:`El ${form.make} ${form.model} del ${form.year} tiene buena demanda en el mercado español. Los ejemplares bien mantenidos cotizan por encima de la media.`,
        factors:[
          {label:"Estado",value:form.cond,impact:"up"},
          {label:"Año",value:form.year,impact:parseInt(form.year)>2015?"up":"neutral"},
          {label:"Km",value:form.km||"N/D",impact:!form.km||parseInt(form.km)<100000?"up":"dn"},
          {label:"Mercado",value:"España",impact:"neutral"},
        ]});
    }
    setLoading(false);
  };

  return (
    <div style={{padding:"12px 0 90px"}}>
      <div className="ai-panel">
        <div className="ai-in">
          <div className="ai-badge">🤖 Powered by Claude AI</div>
          <div className="ai-title">Tasador inteligente</div>
          <div className="ai-sub">Valoración de mercado en segundos</div>
          <div className="ai-form">
            {[["make","Marca *"],["model","Modelo *"],["year","Año *"],["km","Kilómetros"]].map(([k,ph]) => (
              <input key={k} className="ai-inp" placeholder={ph} value={form[k]} onChange={e => set(k,e.target.value)}/>
            ))}
            <select className="ai-inp ai-full" value={form.cond} onChange={e => set("cond",e.target.value)} style={{appearance:"none"}}>
              {["Excelente","Muy bueno","Bueno","Regular","Malo"].map(v => <option key={v} style={{color:C.g9}}>{v}</option>)}
            </select>
          </div>
          <button className="btn btn-gold btn-md" style={{width:"100%",marginTop:11}} onClick={run} disabled={loading}>
            {loading ? "Analizando..." : "🤖 Tasar ahora"}
          </button>
          {loading && (
            <div className="ai-dots">
              <div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/>
              <span style={{fontSize:13,color:"rgba(255,255,255,.35)",marginLeft:6}}>Consultando mercado...</span>
            </div>
          )}
          {result && (
            <div className="ai-result">
              <div style={{fontSize:12,color:"rgba(255,255,255,.35)",marginBottom:3}}>Valoración estimada</div>
              <div className="ai-price">{fmtP(result.min)} — {fmtP(result.max)}</div>
              <div style={{fontSize:13,color:"rgba(255,255,255,.45)",marginTop:3}}>Precio óptimo: <strong style={{color:"#fff"}}>{fmtP(result.mid)}</strong></div>
              <div className="ai-factors">
                {(result.factors||[]).map((f,i) => (
                  <div key={i} className="ai-factor">
                    <div className="ai-fl">{f.label}</div>
                    <div className={`ai-fv ${f.impact==="up"?"up":f.impact==="dn"?"dn":"nu"}`}>
                      {f.impact==="up"?"↑ ":f.impact==="dn"?"↓ ":""}{f.value}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:7,marginTop:11,flexWrap:"wrap"}}>
                {[["Demanda",result.demand],["Tendencia",result.trend==="up"?"📈 Subiendo":"→ Estable"]].map(([l,v]) => (
                  <div key={l} style={{background:"rgba(255,255,255,.05)",borderRadius:8,padding:"4px 9px",fontSize:12,display:"flex",gap:5}}>
                    <span style={{color:"rgba(255,255,255,.3)",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:.4}}>{l}</span>
                    <span style={{color:"#fff",fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="ai-insight">{result.insight}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardScreen({isDealer}) {
  const maxV = Math.max(...DASH_DATA);
  const stats = isDealer
    ? [["🚗","Stock","127","+8","up"],["💰","Ventas mes","34","▲+12%","up"],["👁️","Visitas","18.420","▲+34%","up"],["💬","Consultas","89","▲+5%","up"]]
    : [["❤️","Likes","12.400","▲+18%","up"],["👁️","Vistas","4.821","▲+7%","up"],["🚗","Garaje","2","—","nu"],["🛒","Anuncios","1","—","nu"]];
  return (
    <div style={{paddingBottom:80}}>
      <div style={{padding:"16px 14px 4px"}}>
        <div style={{fontFamily:"var(--ff-d)",fontSize:21,fontWeight:800,letterSpacing:"-.5px"}}>{isDealer ? "🏢 Panel Dealer" : "📊 Dashboard"}</div>
        <div style={{fontSize:13,color:C.g4,marginTop:2}}>Junio 2025</div>
      </div>
      <div className="dash-stats">
        {stats.map(([ico,lbl,val,ch,dir]) => (
          <div key={lbl} className="card dash-sc">
            <div className="dash-si">{ico}</div>
            <div className="dash-sv">{val}</div>
            <div className="dash-sl">{lbl}</div>
            <div className={`dash-ch ${dir==="up"?"clr-up":dir==="dn"?"clr-dn":""}`}>{ch}</div>
          </div>
        ))}
      </div>
      <div className="bar-chart-wrap">
        <div className="bar-title">Visitas al perfil — 2025</div>
        <div className="bar-chart">
          {DASH_DATA.map((v,i) => (
            <div key={i} className="bar-col">
              <div className="bar" style={{height:`${(v/maxV)*100}%`,background:`linear-gradient(180deg,${C.accent},${C.aM})`}}/>
              <div className="bar-lbl">{DASH_M[i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="card" style={{margin:"0 12px",padding:16}}>
        <div style={{fontFamily:"var(--ff-d)",fontSize:14,fontWeight:700,marginBottom:12}}>Top anuncios</div>
        {[["Mazda RX-7 FD","1.240 visitas","34.500€"],["BMW M3 E46","980 visitas","28.000€"],["Honda Type R","620 visitas","36.000€"]].map(([c,v,p]) => (
          <div key={c} style={{display:"flex",alignItems:"center",gap:10,paddingBottom:10,marginBottom:10,borderBottom:`1px solid ${C.g1}`}}>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14}}>{c}</div><div style={{fontSize:12,color:C.g4,marginTop:1}}>{v}</div></div>
            <div style={{fontFamily:"var(--ff-d)",fontWeight:800,color:C.accent,fontSize:14}}>{p}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DEALER SCREEN ────────────────────────────────────────────────────────────
function DealerScreen({did, toast, push}) {
  const dealer = USERS.find(u => u.id===did) || USERS[3];
  const dListings = LISTINGS.filter(l => l.did===did);
  const di = dealer.di || {};
  return (
    <div style={{paddingBottom:80}}>
      <div className="dealer-hero">
        <div className="dealer-in">
          <div className="dv-badge">🏢 Concesionario Verificado</div>
          <div style={{display:"flex",alignItems:"center",gap:13,marginBottom:13}}>
            <Av user={dealer} size={56} style={{border:"3px solid rgba(245,158,11,.4)"}}/>
            <div>
              <div className="dealer-name">{dealer.name}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,.35)",marginTop:3}}>📍 {dealer.loc}</div>
              <div style={{display:"flex",alignItems:"center",gap:6,marginTop:5}}>
                <Stars r={dealer.rating} size={13}/>
                <span style={{fontSize:12,color:"rgba(255,255,255,.35)"}}>{dealer.reviews} reseñas</span>
              </div>
            </div>
          </div>
          {di.brands && <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:13}}>{di.brands.map(b=><span key={b} className="tag tag-gold" style={{fontSize:11}}>{b}</span>)}</div>}
          <div className="dealer-stats">
            {[["🚗 "+di.stock,"En stock"],[(di.sold||0).toLocaleString(),"Vendidos"],["2 años","Garantía"]].map(([v,l]) => (
              <div key={l} className="dealer-sc"><div className="dealer-sv">{v}</div><div className="dealer-sl">{l}</div></div>
            ))}
          </div>
          <div style={{display:"flex",gap:9,marginTop:16}}>
            <button className="btn btn-gold btn-md" style={{flex:1}}>📞 Llamar</button>
            <button className="btn btn-md" style={{flex:1,background:"rgba(255,255,255,.09)",color:"#fff",border:"1px solid rgba(255,255,255,.14)"}} onClick={() => toast("💬 Chat con el concesionario","gold")}>💬 Mensaje</button>
          </div>
        </div>
      </div>
      <div style={{padding:"4px 14px 8px"}}><div style={{fontFamily:"var(--ff-d)",fontSize:17,fontWeight:700}}>Stock disponible ({dListings.length})</div></div>
      <div className="mkt-cards" style={{paddingTop:4}}>
        {dListings.map(l => (
          <div key={l.id} className="mkt-card" onClick={() => push("mdet",{lid:l.id})}>
            <div className="mkt-img">
              <span>{l.emoji}</span>
              <div style={{position:"absolute",bottom:10,right:10,background:"rgba(14,14,14,.88)",color:"#fff",fontFamily:"var(--ff-d)",fontSize:14,fontWeight:800,padding:"5px 11px",borderRadius:9}}>{fmtP(l.price)}</div>
            </div>
            <div className="mkt-body">
              <div className="mkt-name">{l.year} {l.make} {l.model}</div>
              <div className="mkt-specs">
                <span className="mkt-spec">🛣️ {l.km?.toLocaleString()} km</span>
                <span className="mkt-spec">⛽ {l.fuel}</span>
              </div>
              {di.warranty && <div style={{fontSize:12,color:C.green,fontWeight:600,marginTop:7}}>✅ Garantía {di.warranty} incluida</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
function NotifScreen() {
  const notifs = [
    {uid:2,text:"le dio ❤️ a tu publicación",time:"2 min",e:"❤️"},
    {uid:10,text:"tiene un nuevo 911 GT3 en stock",time:"15 min",e:"🏢"},
    {uid:3,text:"empezó a seguirte",time:"1h",e:"👤"},
    {uid:11,text:"publicó un R34 GTR nuevo",time:"3h",e:"🚗"},
    {uid:2,text:"comentó en tu post del GT-R",time:"5h",e:"💬"},
  ];
  return (
    <div style={{paddingBottom:80}}>
      {notifs.map((n,i) => {
        const u = USERS.find(x => x.id===n.uid);
        return (
          <div key={i} className="notif-row">
            <div className="notif-ew">
              <Av user={u} size={44}/>
              <div className="notif-eb">{n.e}</div>
            </div>
            <div className="notif-txt"><strong>{u?.name}</strong> {n.text}</div>
            <span className="notif-t">{n.time}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── NEW POST MODAL ───────────────────────────────────────────────────────────
function NewPostModal({cars, onClose, toast}) {
  const [caption, setCaption] = useState("");
  const [carId, setCarId] = useState("");
  const myCars = cars.filter(c => c.uid===ME.id);
  return (
    <div className="overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="sheet">
        <div className="sheet-handle"/>
        <div className="sheet-body">
          <div className="sheet-title">📸 Nueva publicación</div>
          <div style={{border:`2px dashed ${C.g3}`,borderRadius:16,padding:32,textAlign:"center",marginBottom:14,background:C.g1,cursor:"pointer"}}>
            <div style={{fontSize:34,marginBottom:7}}>📷</div>
            <div style={{fontSize:14,fontWeight:600,color:C.g7}}>Toca para subir foto o vídeo</div>
            <div style={{fontSize:12,color:C.g4,marginTop:3}}>JPG, PNG, MP4 · máx 50MB</div>
          </div>
          <div className="inp-g">
            <label className="inp-lbl">Descripción</label>
            <textarea className="inp" placeholder="Comparte algo sobre tu coche..." style={{minHeight:74,resize:"none"}} value={caption} onChange={e => setCaption(e.target.value)}/>
          </div>
          <div className="inp-g">
            <label className="inp-lbl">Vincular coche (opcional)</label>
            <select className="inp" value={carId} onChange={e => setCarId(e.target.value)}>
              <option value="">Sin vincular</option>
              {myCars.map(c => <option key={c.id} value={c.id}>{c.make} {c.model}</option>)}
            </select>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn btn-light btn-md" style={{flex:1}} onClick={onClose}>Cancelar</button>
            <button className="btn btn-dk btn-md" style={{flex:2}} onClick={() => {
              if (!caption) { toast("Añade una descripción","red"); return; }
              onClose(); toast("✅ Post publicado!","green");
            }}>Publicar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [atype, setAtype] = useState("user");
  const [tab, setTab] = useState("feed");
  const [stack, setStack] = useState([]);
  const [posts, setPosts] = useState(POSTS_INIT);
  const [cars, setCars] = useState(CARS);
  const [msgs, setMsgs] = useState(MSGS_INIT);
  const [toasts, setToasts] = useState([]);
  const [showPost, setShowPost] = useState(false);

  const toast = useCallback((msg, type="dk") => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, {id,msg,type}]);
    setTimeout(() => setToasts(t => t.filter(x => x.id!==id)), 3000);
  }, []);

  // Push a new screen onto the stack
  const push = useCallback((screen, params={}) => {
    setStack(s => [...s, {screen, params}]);
  }, []);

  // Pop back
  const pop = useCallback(() => setStack(s => s.slice(0,-1)), []);

  // ── LOGIN ──
  if (!loggedIn) return (
    <>
      <style>{G}</style>
      <ToastStack toasts={toasts}/>
      <AuthScreen onLogin={t => {
        setAtype(t);
        setLoggedIn(true);
        // toast after state settles
        setTimeout(() => toast(t==="dealer" ? "🏢 Bienvenido, cuenta dealer activada" : "✅ ¡Bienvenido a CarSocial!", t==="dealer" ? "gold" : "green"), 100);
      }}/>
    </>
  );

  // ── STACKED SCREEN (detail pages) ──
  const current = stack[stack.length-1];
  if (current) {
    const {screen, params} = current;
    const titles = {
      "mdet":"Anuncio",
      "dealer":"Concesionario",
      "profile-view":"Perfil",
      "chat-detail": USERS.find(u=>u.id===params.uid)?.name || "Chat",
      "dashboard":"Dashboard",
    };
    const renderStacked = () => {
      switch(screen) {
        case "mdet":        return <MarketDetailScreen lid={params.lid} toast={toast} push={push}/>;
        case "dealer":      return <DealerScreen did={params.did} toast={toast} push={push}/>;
        case "profile-view":return <ProfileScreen uid={params.uid} push={push} cars={cars} toast={toast}/>;
        case "chat-detail": return <ChatDetailScreen uid={params.uid} msgs={msgs} setMsgs={setMsgs}/>;
        case "dashboard":   return <DashboardScreen isDealer={atype==="dealer"}/>;
        default:            return null;
      }
    };
    return (
      <>
        <style>{G}</style>
        <ToastStack toasts={toasts}/>
        <div className="shell">
          <div className="topbar">
            <div className="tb-back" onClick={pop}>‹ Atrás</div>
            <div style={{flex:1,textAlign:"center"}}><span className="tb-title">{titles[screen]||""}</span></div>
            <div style={{width:56}}/>
          </div>
          {/* Chat detail needs its own flex column layout */}
          {screen==="chat-detail" ? (
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              {renderStacked()}
            </div>
          ) : (
            <div className="scroller">{renderStacked()}</div>
          )}
        </div>
      </>
    );
  }

  // ── MAIN APP ──
  const topBarContent = () => {
    switch(tab) {
      case "feed":   return { left:<span className="tb-brand">Car<em>Social</em></span>, right:[{icon:"🔔",fn:()=>setTab("notif")},{icon:"💬",badge:true,fn:()=>setTab("chat")}] };
      case "market": return { left:<span className="tb-title">Mercado 🛒</span>, right:[{icon:"🔍",fn:()=>{}}] };
      case "garage": return { left:<span className="tb-title">Mi Garaje 🚗</span>, right:[] };
      case "chat":   return { left:<span className="tb-title">Mensajes</span>, right:[] };
      case "profile":return { left:<span className="tb-title">Perfil</span>, right:[{icon:"⚙️",fn:()=>{}}] };
      case "notif":  return { left:<span className="tb-title">Notificaciones</span>, right:[] };
      case "dash":   return { left:<span className="tb-title">{atype==="dealer"?"Panel Dealer":"Dashboard"}</span>, right:[] };
      default:       return { left:<span className="tb-brand">Car<em>Social</em></span>, right:[] };
    }
  };

  const { left, right } = topBarContent();

  const renderMain = () => {
    switch(tab) {
      case "feed":    return <FeedScreen posts={posts} setPosts={setPosts} cars={cars} toast={toast}/>;
      case "market":  return <MarketScreen listings={LISTINGS} toast={toast} push={push}/>;
      case "garage":  return <GarageScreen cars={cars} setCars={setCars} toast={toast}/>;
      case "chat":    return <ChatListScreen push={push} msgs={msgs}/>;
      case "profile": return <ProfileScreen uid={ME.id} push={push} cars={cars} toast={toast}/>;
      case "notif":   return <NotifScreen/>;
      case "dash":    return <DashboardScreen isDealer={atype==="dealer"}/>;
      default:        return null;
    }
  };

  const botTabs = [
    {id:"feed",  icon:"🏠", label:"Inicio"},
    {id:"market",icon:"🛒", label:"Mercado"},
    {id:"_plus", center:true},
    {id:"garage",icon:"🚗", label:"Garaje"},
    {id:"profile",icon:"👤",label:"Perfil"},
  ];

  return (
    <>
      <style>{G}</style>
      <ToastStack toasts={toasts}/>

      {showPost && <NewPostModal cars={cars} onClose={() => setShowPost(false)} toast={toast}/>}

      <div className="shell">
        {/* TOP BAR */}
        <div className="topbar">
          <div style={{flex:1}}>{left}</div>
          <div className="tb-right">
            {right.map((btn,i) => (
              <button key={i} className="btn btn-ghost btn-ico" style={{position:"relative",fontSize:19}} onClick={btn.fn}>
                {btn.icon}
                {btn.badge && <span className="bni-dot"/>}
              </button>
            ))}
          </div>
        </div>

        {/* SCROLL AREA */}
        <div className="scroller">
          {renderMain()}
        </div>

        {/* BOTTOM NAV */}
        <div className="botnav">
          {botTabs.map(t => t.center ? (
            <button key="_plus" className="bn-plus" onClick={() => setShowPost(true)}>＋</button>
          ) : (
            <button key={t.id} className={`bni ${tab===t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <span className="bni-icon">{t.icon}</span>
              <span className="bni-lbl">{t.label}</span>
              {t.id==="chat" && <span className="bni-dot"/>}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
