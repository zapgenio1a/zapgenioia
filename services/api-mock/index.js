const express = require("express");
const cors = require("cors");
const QRCode = require("qrcode");
const app = express(); app.use(cors()); app.use(express.json());
const PORT = process.env.PORT || 3000;
const store = { sessions:{}, messages:[], usage:{messagesSent:0,messagesReceived:0,tokensLLM:0} };

app.post("/sessions", async (_req,res)=>{ try{
  const sessionId = "sess-"+Math.random().toString(36).slice(2,8);
  const qr = await QRCode.toDataURL(zapgenioia://pair/);
  store.sessions[sessionId] = { status:"PENDING" };
  res.json({ sessionId, qrCodeDataUrl: qr, status:"PENDING" });
} catch(e){ res.status(500).json({ error:"QR_ERROR" }); }});

app.post("/sessions/:id/confirm",(req,res)=>{ const {id}=req.params;
  if(!store.sessions[id]) return res.status(404).json({ error:"NOT_FOUND" });
  store.sessions[id].status="CONNECTED";
  res.json({ sessionId:id, status:"CONNECTED" });
});

app.delete("/sessions/:id",(req,res)=>{ const {id}=req.params;
  if(!store.sessions[id]) return res.status(404).json({ error:"NOT_FOUND" });
  delete store.sessions[id]; res.json({ ok:true });
});

app.post("/messages/send",(req,res)=>{ const {to,text,sessionId}=req.body||{};
  if(!to||!text||!sessionId) return res.status(400).json({ error:"MISSING_FIELDS" });
  if(!store.sessions[sessionId]) return res.status(404).json({ error:"SESSION_NOT_FOUND" });
  const id="msg-"+Math.random().toString(36).slice(2,10); const ts=Date.now();
  store.messages.push({id,to,text,sessionId,ts}); store.usage.messagesSent++;
  res.json({id,status:"SENT",ts});
});

app.get("/usage",(_req,res)=>res.json(store.usage));
app.get("/",(_req,res)=>res.json({ ok:true, service:"api-mock", version:"0.1.0" }));
app.listen(PORT,()=>console.log(pi-mock rodando em http://localhost:));
