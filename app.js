import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = id => document.getElementById(id);
const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("PASTE_") && firebaseConfig.projectId !== "YOUR_PROJECT_ID";
let auth, db, currentUser = null, stopFollows = null, stopAlerts = null;

function message(text){ $("auth-message").textContent = text; }
function safeName(value){ return value.trim().replace(/^@/,"").replace(/[^a-zA-Z0-9._]/g,"").slice(0,40); }
function renderCreators(items){
  const root=$("follow-list"); root.replaceChildren();
  if(!items.length){root.innerHTML='<div class="empty">You have not added any creators yet.</div>';return;}
  items.forEach(item=>{
    const el=document.createElement("div");el.className="creator";
    const left=document.createElement("div");const name=document.createElement("div");name.className="creator-name";name.textContent="@"+item.username;
    const sub=document.createElement("small");sub.textContent="Creator followed";left.append(name,sub);
    const btn=document.createElement("button");btn.className="remove";btn.textContent="Remove";btn.onclick=async()=>{if(currentUser) await deleteDoc(doc(db,"users",currentUser.uid,"follows",item.id));};
    el.append(left,btn);root.append(el);
  });
}
function renderAlerts(items){
  const root=$("alerts");root.replaceChildren();
  if(!items.length){root.innerHTML='<div class="empty">No alerts yet. Alerts appear when an authorized source publishes them.</div>';return;}
  items.forEach(a=>{
    const el=document.createElement("div");el.className="alert";
    const icon=document.createElement("div");icon.className="alert-icon";icon.textContent=a.type==="live"?"🔴":a.type==="photo"?"📸":"🎬";
    const body=document.createElement("div");const title=document.createElement("strong");title.textContent="@"+(a.username||"creator")+" · "+(a.type||"update").toUpperCase();
    const p=document.createElement("p");p.textContent=a.message||"New creator update";
    const time=document.createElement("small");time.textContent=a.createdAt?.toDate?a.createdAt.toDate().toLocaleString():"Recently";
    body.append(title,p,time);el.append(icon,body);root.append(el);
  });
}
if(configured){
  const app=initializeApp(firebaseConfig);auth=getAuth(app);db=getFirestore(app);
  $("connection").textContent="Firebase configured";$("connection").style.color="#75e6b0";
  $("signup").onclick=async()=>{try{await createUserWithEmailAndPassword(auth,$("email").value,$("password").value);message("Account created.");}catch(e){message(e.message);}};
  $("login").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("email").value,$("password").value);message("Signed in.");}catch(e){message(e.message);}};
  $("logout").onclick=()=>signOut(auth);
  onAuthStateChanged(auth,user=>{
    currentUser=user;$("logout").hidden=!user;$("signup").hidden=!!user;$("login").hidden=!!user;
    if(stopFollows)stopFollows();if(stopAlerts)stopAlerts();
    if(!user){renderCreators([]);message("Sign in to sync your followed creators.");return;}
    message("Signed in as "+user.email);
    stopFollows=onSnapshot(collection(db,"users",user.uid,"follows"),snap=>renderCreators(snap.docs.map(d=>({id:d.id,...d.data()}))));
    // Alert documents are written by a trusted, authorized backend—not by this public client.
    stopAlerts=onSnapshot(query(collection(db,"alerts"),orderBy("createdAt","desc"),limit(30)),snap=>renderAlerts(snap.docs.map(d=>d.data())),err=>message("Alerts unavailable: "+err.message));
  });
  $("follow-form").onsubmit=async e=>{
    e.preventDefault();if(!currentUser){message("Please sign in first.");return;}
    const username=safeName($("username").value);if(!username){message("Enter a valid username.");return;}
    try{await setDoc(doc(db,"users",currentUser.uid,"follows",username),{username,createdAt:new Date()});$("username").value="";message("Creator added. Updates need an authorized TikTok data source.");}
    catch(err){message(err.message);}
  };
}else{
  $("connection").textContent="Firebase setup needed";
  $("follow-form").onsubmit=e=>{e.preventDefault();message("First add your Firebase settings in firebase-config.js.");};
  $("signup").onclick=$("login").onclick=()=>message("First add your Firebase settings in firebase-config.js.");
}
