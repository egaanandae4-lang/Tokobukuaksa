
// ==================================
// 1. KONFIGURASI SUPABASE
// ==================================

const SUPABASE_URL =
  "https://bmnvvaggulmvtcewdwny.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_1nRtTTVy4D8Qc4Xsvduclg_CBSVLl5M";

const client = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);


// ==================================
// 2. VARIABEL APLIKASI
// ==================================

let isRegister = false;
let cart = [];


// ==================================
// 3. STATUS PENGGUNA
// ==================================

function updateUser(session) {
  const status = document.getElementById("userStatus");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (session && session.user) {
    status.innerText =
      session.user.user_metadata?.full_name ||
      session.user.email;

    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    status.innerText = "Pengunjung";
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}


// ==================================
// 4. CEK SESSION
// ==================================

async function checkSession() {
  const { data, error } = await client.auth.getSession();

  if (error) {
    console.error("Gagal memeriksa sesi:", error.message);
    return;
  }

  updateUser(data.session);
}


// ==================================
// 5. LOGIN MODAL
// ==================================

function openLogin() {
  document.getElementById("loginModal")
    .classList.add("active");
}

function closeLogin() {
  document.getElementById("loginModal")
    .classList.remove("active");
}

function switchForm() {
  isRegister = !isRegister;

  document.getElementById("formTitle").innerText =
    isRegister ? "Buat Akun" : "Selamat Datang";

  document.getElementById("formDesc").innerText =
    isRegister
      ? "Daftar akun Aksara Hati"
      : "Masuk ke akun Aksara Hati";

  const nameInput = document.getElementById("name");

  nameInput.style.display =
    isRegister ? "block" : "none";

  nameInput.required = isRegister;

  document.getElementById("submitBtn").innerText =
    isRegister ? "Daftar Sekarang" : "Login";

  document.getElementById("switchText").innerText =
    isRegister
      ? "Sudah punya akun? Login"
      : "Belum punya akun? Daftar";
}


// ==================================
// 6. LOGIN DAN REGISTRASI SUPABASE
// ==================================

document.getElementById("authForm")
  .addEventListener("submit", async function(e) {

    e.preventDefault();

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const name =
      document.getElementById("name").value.trim();

    const button =
      document.getElementById("submitBtn");

    button.disabled = true;

    try {
      let result;

      if (isRegister) {

        if (!name) {
          throw new Error("Nama lengkap wajib diisi.");
        }

        result = await client.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: name
            }
          }
        });

      } else {

        result = await client.auth.signInWithPassword({
          email: email,
          password: password
        });

      }

      if (result.error) {
        throw result.error;
      }

      if (isRegister && !result.data.session) {

        alert(
          "Pendaftaran berhasil! Silakan cek email untuk verifikasi."
        );

      } else {

        alert("Selamat datang di Toko Aksara Hati!");

        closeLogin();

      }

      document.getElementById("authForm").reset();

    } catch (error) {

      alert("Gagal: " + error.message);

    } finally {

      button.disabled = false;

    }

  });


// ==================================
// 7. PANTAU STATUS LOGIN
// ==================================

client.auth.onAuthStateChange((event, session) => {
  updateUser(session);
});


// ==================================
// 8. LOGOUT
// ==================================

async function logout() {

  const { error } = await client.auth.signOut();

  if (error) {
    alert("Gagal logout: " + error.message);
    return;
  }

  alert("Berhasil logout dari Aksara Hati.");

}


// ==================================
// 9. KERANJANG
// ==================================

function addCart(book) {

  cart.push(book);

  alert(
    book +
    " berhasil ditambahkan ke keranjang.\nJumlah buku: " +
    cart.length
  );

}


// ==================================
// 10. JALANKAN APLIKASI
// ==================================

checkSession();
