const form = document.querySelector('#enquiry');
const topic = form.elements.topic;
const message = form.elements.message;
const query = new URLSearchParams(location.search);

// Pre-fill an enquiry started on the Products or Services page.
topic.value = query.get('topic') || '';
if (topic.selectedIndex < 0) topic.value = '';
if (topic.value === 'product' && query.get('item')) {
  message.value = 'I would like to ask about the ' + query.get('item').slice(0, 60) + '. ';
}

form.onreset = function () {
  form.classList.remove('was-validated');
  form.elements.name.focus();
};

form.onsubmit = function (event) {
  event.preventDefault();
  message.value = message.value.trim();
  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    form.querySelector(':invalid').focus();
    return;
  }

  // Coursework demo. Download a copy on the visitor's device.
  const details = [
    'Name: ' + form.elements.name.value.trim(),
    'Email: ' + form.elements.email.value,
    'Enquiry topic: ' + topic.selectedOptions[0].text,
    'Message: ' + message.value
  ];
  const file = new Blob([details.join('\r\n')], {type: 'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'meech-enquiry.txt';
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    location.assign('thankyou.html');
  }, 350);
};
