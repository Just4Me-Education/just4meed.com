// Topic search on /research/: shows only the topics that contain every typed word. Runs in the page only; sends nothing.
(function(){
  var q=document.getElementById('q'),clear=document.getElementById('clear'),count=document.getElementById('count'),none=document.getElementById('none');
  var topics=[].slice.call(document.querySelectorAll('.topic'));
  var toc={};[].slice.call(document.querySelectorAll('#toc a')).forEach(function(a){toc[a.getAttribute('href').slice(1)]=a.parentNode;});
  function run(){
    var terms=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),shown=0;
    topics.forEach(function(t){
      var text=(t.textContent+' '+(t.dataset.keys||'')).toLowerCase();
      var ok=terms.every(function(w){return text.indexOf(w)>-1;});
      t.hidden=!ok;if(toc[t.id])toc[t.id].hidden=!ok;if(ok)shown++;
    });
    none.hidden=shown>0;
    count.textContent=terms.length?('Showing '+shown+' of '+topics.length+' topics'):('Showing all '+topics.length+' topics');
  }
  q.addEventListener('input',run);
  clear.addEventListener('click',function(){q.value='';run();q.focus();});
})();
