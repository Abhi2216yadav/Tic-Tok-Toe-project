document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('userForm');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = event.target.name.value;
    var contact = event.target.contact.value;
    var email = event.target.email.value;
    var password = event.target.password.value;

    var message = 'Thank you, ' + name + ', for registering! Your contact: ' + contact + ', email: ' + email;
    var messageEl = document.getElementById('message');
    if (messageEl) messageEl.innerText = message;
    form.reset();
  });
});


