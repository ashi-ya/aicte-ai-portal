// // frontend/upload.js
// document.getElementById('upload-form').addEventListener('submit', async (e) => {
//   e.preventDefault();

//   const token = localStorage.getItem('token');
//   const message = document.getElementById('message');

//   if (!token) {
//     message.textContent = 'Please login first.';
//     message.style.color = 'red';
//     return;
//   }

//   const formData = new FormData();
//   formData.append('file', document.getElementById('file').files[0]);

//   try {
//     const response = await fetch('http://localhost:5000/api/upload', {
//       method: 'POST',
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//       body: formData
//     });

//     const data = await response.json();

//     if (response.ok) {
//       message.textContent = data.message;
//       message.style.color = 'green';
//     } else {
//       message.textContent = data.error || 'Upload failed';
//       message.style.color = 'red';
//     }
//   } catch (error) {
//     console.error('Upload error:', error);
//     message.textContent = 'Network error. Please try again.';
//     message.style.color = 'red';
//   }
// });
// frontend/upload.js
document.getElementById('upload-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const token = localStorage.getItem('token');
  const message = document.getElementById('message');
  message.innerHTML = ''; // clear old message

  if (!token) {
    message.textContent = 'Please login first.';
    message.style.color = 'red';
    return;
  }

  const formData = new FormData(document.getElementById('upload-form'));

  try {
    const res = await fetch('http://localhost:5000/api/upload', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await res.json();

    if (res.ok) {
      message.innerHTML = `
        <p style="color: green;">✅ ${result.message}</p>
        <p><strong>Validation Status:</strong> ${result.validationStatus}</p>
      `;

      if (result.validationErrors && result.validationErrors.length > 0) {
        message.innerHTML += `<p><strong>Validation Errors:</strong></p><ul>${result.validationErrors.map(err => `<li>${err}</li>`).join('')}</ul>`;
      }
    } else {
      message.textContent = result.error || 'Upload failed.';
      message.style.color = 'red';
    }
  } catch (err) {
    console.error(err);
    message.textContent = 'Network error. Try again.';
    message.style.color = 'red';
  }
});
