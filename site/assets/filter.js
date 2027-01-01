(function(){var q=document.getElementById('q'),rows=[].slice.call(document.querySelectorAll('tbody tr')),n=document.getElementById('shown');
function run(){var t=q.value.trim().toLowerCase(),c=0;rows.forEach(function(r){var ok=!t||r.getAttribute('data-find').indexOf(t)>=0;r.hidden=!ok;if(ok)c++});n.textContent=c}
q.addEventListener('input',run);run()})();
