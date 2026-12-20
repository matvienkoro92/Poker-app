'use strict';
// Called only at room creation with the authenticated host's account.
module.exports=async function gameKit(id){
 if(!id)return {};
 const {memberProfile,redis}=require('./club-social');
 const [profile,[raw]]=await Promise.all([memberProfile(id,{tournamentIdentity:true}),redis([['GET','poker_app:player_hall:'+id]])]);
 if(!profile.bound||!raw)return {};
 const {kit}=require('./villa-rewards').account(profile,0,JSON.parse(raw)||{});
 return Object.fromEntries(['cue','table','backgammon','checkers','chess'].filter(k=>Number.isInteger(kit[k])).map(k=>[k,kit[k]]));
};
