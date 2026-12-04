/* Hero Reel: plays silently on a loop. "Tap for sound" restarts it from the top with sound and shows the controls.
   People who ask their phone for reduced motion get the poster and a play button instead of autoplay. */
(function(){
  document.querySelectorAll('.reel').forEach(function(box){
    var v = box.querySelector('video'), b = box.querySelector('.snd');
    if (!v) return;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { v.removeAttribute('autoplay'); v.pause(); }
    else { var p = v.play(); if (p && p.catch) p.catch(function(){}); }
    function sound(){
      v.muted = false; v.loop = false; v.currentTime = 0; v.controls = true;
      var p = v.play(); if (p && p.catch) p.catch(function(){});
      box.classList.add('on');
    }
    if (b) b.addEventListener('click', sound);
    v.addEventListener('click', function(){ if (!box.classList.contains('on')) sound(); });
  });
})();
