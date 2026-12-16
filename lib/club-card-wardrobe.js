"use strict";
const catalog=require("../hero-catalog");
const {owned}=require("./hero-collection");
function available(state){
  return Object.fromEntries(Object.keys(catalog.outfitCovers).map(character=>[
    character,catalog.outfits.filter(outfit=>outfit.models.every(id=>{
      const item=owned(state,id);
      return item&&catalog.compatible(item,character);
    })).map(outfit=>outfit.id)
  ]));
}
async function read(accountId){
  const [row]=await require("./redis").pipeline([["GET","poker_app:profile_hero:"+accountId]],{
    context:"club-card.wardrobe",throwOnError:true
  });
  return available(require("./profile-hero").parse(row.result));
}
module.exports={read,available};
