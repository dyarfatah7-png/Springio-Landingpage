function openModal(id){document.getElementById('modal-'+id).classList.add('active')}
  function closeModal(id){document.getElementById('modal-'+id).classList.remove('active')}
  function closeCookie(){document.getElementById('cookieBanner').classList.add('hidden')}
  document.querySelectorAll('.modal-overlay').forEach(function(o){
    o.addEventListener('click',function(e){if(e.target===o)o.classList.remove('active')})
  });
