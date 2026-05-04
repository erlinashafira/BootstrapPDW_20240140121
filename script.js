const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // biar ga reload

  let nama = document.querySelector("input[type='text']").value;
  let email = document.querySelector("input[type='email']").value;
  let pesan = document.querySelector("textarea").value;

  if (nama === "" || email === "" || pesan === "") {
    alert("Harap isi semua data!");
    return;
  }

  console.log("Nama:", nama);
  console.log("Email:", email);
  console.log("Pesan:", pesan);

  alert("Pesan berhasil dikirim!");

  form.reset();
});