// Shared site JS (small utilities & placeholders)
(function(){
  window.bg = window.bg || {};
  if(!window.bg.repoOrg) window.bg.repoOrg = 'bluegiant-controls';

  // Simple search stub - can be wired to an actual search later
  window.bg.search = function(query){
    console.log('search stub:', query);
    return [];
  };

  // Small helper to open external links safely
  window.bg.openExternal = function(url){
    try{ window.open(url, '_blank', 'noopener'); }catch(e){ window.location.href = url; }
  };
})();
