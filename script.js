document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(link.getAttribute('href'))
        .scrollIntoView({ behavior: 'smooth' });
    });
  });

  function sendWhatsApp(){
  let name = document.getElementById('name').value;
  let phone = document.getElementById('phone').value;
  let service = document.getElementById('service').value;
  let date = document.getElementById('date').value;
  let time = document.getElementById('time').value;

  let msg = `New Appointment:%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0ADate: ${date}%0ATime: ${time}`;

  window.open(`https://wa.me/923001234567?text=${msg}`);
}