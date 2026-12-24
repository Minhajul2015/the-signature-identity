document.getElementById('year').textContent=Math.max(2027,new Date().getFullYear());
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
const saveButton=document.getElementById('save-contact'),saveStatus=document.getElementById('save-status');
saveButton.addEventListener('click',async()=>{
  const phone='+8801538321039';
  if(window.claude){ // the preview blocks contact-file downloads, so copy the number instead
    try{await navigator.clipboard.writeText(phone);saveStatus.textContent='Number copied. Add it to your contacts as Minhajul Abedin.'}
    catch(e){saveStatus.textContent='Please add +880 1538-321039 to your contacts as Minhajul Abedin.'}
    return;
  }
  location.href='contact.vcf'; // a real file lets the phone offer its Contacts app
  saveStatus.textContent='If Contacts does not open by itself, open the downloaded file and tap Save.';
});
if(window.claude){ // the preview blocks mailto links, so open Gmail's compose page instead
  const mail=document.querySelector('.contact-link');
  mail.href='https://mail.google.com/mail/?view=cm&fs=1&to=minhajul.pu@gmail.com';
  mail.target='_blank';mail.rel='noopener noreferrer';
}
