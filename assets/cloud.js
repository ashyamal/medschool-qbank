/* Firebase sign-in (GitHub) and Firestore access shared by every page. */
window.Cloud=(()=>{
  const c=window.FIREBASE_CONFIG||{};
  const ok=!!(window.firebase&&c.apiKey&&!/^PASTE/.test(c.apiKey));
  const C={ok,db:null};
  if(!ok){C.getName=async()=>null;C.setName=async()=>{};C.currentUser=async()=>null;C.signIn=async()=>{throw new Error('not-configured')};C.signOut=async()=>{};C.why=()=>'Sign-in is not set up yet.';return C}
  firebase.initializeApp(c);
  const auth=firebase.auth();C.db=firebase.firestore();
  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
  const label=u=>{const p=(u.providerData||[])[0];
    return u.displayName||(p&&p.displayName)||localStorage.getItem('qb:gh:'+u.uid)||u.email||'Signed in'};
  const wrap=u=>u?{uid:u.uid,label:label(u)}:null;
  const first=new Promise(r=>{const off=auth.onAuthStateChanged(u=>{off();r(u)})});
  C.currentUser=async()=>{try{await auth.getRedirectResult().then(remember)}catch(e){}return wrap(await first||auth.currentUser)};
  function remember(res){try{const n=res&&res.additionalUserInfo&&res.additionalUserInfo.username;if(n&&res.user)localStorage.setItem('qb:gh:'+res.user.uid,n)}catch(e){}return res}
  C.signIn=async(kind)=>{const p=kind==='github'?new firebase.auth.GithubAuthProvider():new firebase.auth.GoogleAuthProvider();
    if(kind!=='github')p.setCustomParameters({prompt:'select_account'});
    try{const r=await auth.signInWithPopup(p);remember(r);return wrap(r.user)}
    catch(e){if(e&&/popup-blocked|operation-not-supported/.test(e.code||'')){await auth.signInWithRedirect(p);return new Promise(()=>{})}throw e}};
  C.signOut=()=>auth.signOut();
  C.getName=async uid=>{try{const d=await C.db.doc('people/'+uid).get();const v=d.exists?d.data():null;return v&&v.named&&v.name?v.name:null}catch(e){return null}};
  C.setName=async(uid,name)=>{await C.db.doc('people/'+uid).set({name,named:true,t:Date.now()})};
  C.why=e=>{const k=(e&&e.code)||'';
    if(/popup-closed|cancelled-popup/.test(k))return 'The sign-in window was closed before finishing. Try again.';
    if(/unauthorized-domain/.test(k))return 'This website address isn\'t on the Firebase authorized-domains list yet (see setup step 5).';
    if(/operation-not-allowed/.test(k))return 'That sign-in method isn\'t turned on in Firebase yet.';
    if(/account-exists/.test(k))return 'You already have an account with this email under the other sign-in button. Use that one instead.';
    return 'Sign-in didn\'t work ('+(k||'unknown error')+'). Try again.'};
  return C})();
