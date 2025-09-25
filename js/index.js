document.addEventListener("DOMContentLoaded", () => {
  // ===== NAVBAR SCROLL =====
  const navLinks = document.querySelectorAll(".navbar a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ===== REGISTER BUTTON SCROLL =====
  const registerBtn = document.querySelector(".register-btn");
  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      const registerSection = document.getElementById("register");
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // ===== REGISTER FORMS =====
  const forms = document.querySelectorAll(".register-form");

  forms.forEach((form) => {
    const nameInput = form.querySelector('input[type="text"]');
    const phoneInput = form.querySelector('input[type="tel"]');
    const requestInput = form.querySelector(
      "textarea, input[placeholder='Yêu cầu']"
    );

    const nameError = nameInput.nextElementSibling;
    const phoneError = phoneInput.nextElementSibling;
    const requestError = requestInput ? requestInput.nextElementSibling : null;

    const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/;
    const phoneRegex = /^[0-9]{9,11}$/;

    // === LIVE VALIDATION ===
    nameInput.addEventListener("input", () => {
      if (
        nameInput.value.trim().length >= 2 &&
        nameRegex.test(nameInput.value.trim())
      ) {
        nameError.textContent = "";
      }
    });

    phoneInput.addEventListener("input", () => {
      if (phoneRegex.test(phoneInput.value.trim())) {
        phoneError.textContent = "";
      }
    });

    // === SUBMIT VALIDATION ===
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Reset errors
      nameError.textContent = "";
      phoneError.textContent = "";
      if (requestError) requestError.textContent = "";

      let isValid = true;

      // Validate name
      if (!nameInput.value.trim()) {
        nameError.textContent = "Vui lòng nhập Họ Tên!";
        isValid = false;
      } else if (
        nameInput.value.trim().length < 2 ||
        !nameRegex.test(nameInput.value.trim())
      ) {
        nameError.textContent = "Họ Tên không hợp lệ!";
        isValid = false;
      }

      // Validate phone
      if (!phoneInput.value.trim()) {
        phoneError.textContent = "Vui lòng nhập SĐT!";
        isValid = false;
      } else if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneError.textContent = "SĐT phải là số từ 9–11 chữ số!";
        isValid = false;
      }

      // If valid → save
      if (isValid) {
        const savedUsers =
          JSON.parse(localStorage.getItem("registeredUsers")) || [];
        savedUsers.push({
          username: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          request: requestInput ? requestInput.value.trim() : "",
        });
        localStorage.setItem("registeredUsers", JSON.stringify(savedUsers));

        form.reset();
        if (isValid) {
          const savedUsers =
            JSON.parse(localStorage.getItem("registeredUsers")) || [];
          savedUsers.push({
            username: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            request: requestInput ? requestInput.value.trim() : "",
          });
          localStorage.setItem("registeredUsers", JSON.stringify(savedUsers));

          form.reset();

          // SweetAlert success popup
          Swal.fire({
            icon: "success",
            title: "Đăng ký thành công!",
            text: "Thông tin của bạn đã được lưu.",
            confirmButtonText: "OK",
          });
        }
      }
    });
  });
});