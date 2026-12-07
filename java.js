const KEYS = {
  users: "enrolly_users",
  courses: "enrolly_courses",
  current: "enrolly_current",
  theme: "enrolly_theme",
};

const VALID_SCHEDULE_SLOTS = ["09:00", "11:00", "13:00"];

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function read(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

const DEFAULT_USERS = [
  {
    id: "20260001",
    name: "Sara Ahmed",
    phone: "+20 100 123 4567",
    email: "student@enrolly.edu",
    password: "123",
    role: "student",
    completedCourses: ["CS101"],
    registeredCourses: ["CS201"],
  },
  {
    id: "ADMIN01",
    name: "Dr. Karim Hassan",
    phone: "+20 100 987 6543",
    email: "admin@enrolly.edu",
    password: "admin",
    role: "admin",
  },
];

const DEFAULT_COURSES = [
  {
    code: "CS101",
    title: "Introduction to Programming",
    dept: "cs",
    hours: 3,
    capacity: 50,
    enrolled: 45,
    prerequisites: [],
    instructor: "Dr. Hany Adel",
    schedule: [
      { day: "sun", slot: "13:00" },
      { day: "tue", slot: "13:00" },
    ],
    description:
      "Core programming concepts, variables, loops, and problem solving.",
    active: true,
  },
  {
    code: "CS201",
    title: "Data Structures",
    dept: "cs",
    hours: 3,
    capacity: 40,
    enrolled: 29,
    prerequisites: ["CS101"],
    instructor: "Dr. Mona Samir",
    schedule: [
      { day: "sun", slot: "09:00" },
      { day: "tue", slot: "09:00" },
    ],
    description:
      "Arrays, linked lists, stacks, queues, trees, and graph algorithms.",
    active: true,
  },
  {
    code: "CS230",
    title: "Database Systems",
    dept: "is",
    hours: 3,
    capacity: 35,
    enrolled: 35,
    prerequisites: ["CS101"],
    instructor: "Dr. Tariq Nabil",
    schedule: [
      { day: "mon", slot: "11:00" },
      { day: "wed", slot: "11:00" },
    ],
    description:
      "Relational modeling, ER diagrams, normalization, and SQL queries.",
    active: true,
  },
  {
    code: "AI210",
    title: "Foundations of Artificial Intelligence",
    dept: "ai",
    hours: 3,
    capacity: 30,
    enrolled: 18,
    prerequisites: ["CS201"],
    instructor: "Dr. Salma Kamal",
    schedule: [
      { day: "mon", slot: "09:00" },
      { day: "wed", slot: "09:00" },
    ],
    description:
      "Search algorithms, knowledge representation, and introductory machine learning.",
    active: true,
  },
  {
    code: "IT205",
    title: "Computer Networks",
    dept: "it",
    hours: 3,
    capacity: 40,
    enrolled: 22,
    prerequisites: [],
    instructor: "Dr. Basem Ali",
    schedule: [
      { day: "sun", slot: "11:00" },
      { day: "tue", slot: "11:00" },
    ],
    description:
      "OSI and TCP/IP models, routing, switching, and transport protocols.",
    active: true,
  },
];

function seedInitialData() {
  if (!read(KEYS.users, null)) {
    save(KEYS.users, DEFAULT_USERS);
  }
  if (!read(KEYS.courses, null)) {
    save(KEYS.courses, DEFAULT_COURSES);
  }
  if (!read(KEYS.theme, null)) {
    save(KEYS.theme, "light");
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
}

function initTheme() {
  const savedTheme = read(KEYS.theme, "light");
  applyTheme(savedTheme);

  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const currentTheme = read(KEYS.theme, "light");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      save(KEYS.theme, nextTheme);
      applyTheme(nextTheme);
    });
  }
}

function initLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (event) => {
      event.preventDefault();
      localStorage.removeItem(KEYS.current);
      window.location.href = "index.html";
    });
  }
}

function showAuthMessage(messageEl, text, type = "error") {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  messageEl.hidden = false;
}

function hideAuthMessage(messageEl) {
  if (!messageEl) return;
  messageEl.textContent = "";
  messageEl.hidden = true;
}

function toggleAuthView(viewName, elements) {
  const { loginView, registerView, showRegisterBtn, messageEl } = elements;
  hideAuthMessage(messageEl);

  const isRegister = viewName === "register";
  if (loginView) loginView.hidden = isRegister;
  if (registerView) registerView.hidden = !isRegister;
  if (showRegisterBtn) {
    showRegisterBtn.setAttribute("aria-expanded", String(isRegister));
  }
}

function redirectByRole(role) {
  if (role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initAuthPage() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  if (!loginForm && !registerForm) return;

  const elements = {
    loginView: document.getElementById("loginView"),
    registerView: document.getElementById("registerView"),
    showRegisterBtn: document.getElementById("showRegisterBtn"),
    showLoginBtn: document.getElementById("showLoginBtn"),
    messageEl: document.getElementById("authMessage"),
    loginEmailInput: document.getElementById("loginEmail"),
    loginPasswordInput: document.getElementById("loginPassword"),
    loginRoleSelect: document.getElementById("loginRole"),
    regNameInput: document.getElementById("regName"),
    regPhoneInput: document.getElementById("regPhone"),
    regEmailInput: document.getElementById("regEmail"),
    regPasswordInput: document.getElementById("regPassword"),
    regRoleSelect: document.getElementById("regRole"),
  };

  if (elements.showRegisterBtn) {
    elements.showRegisterBtn.addEventListener("click", () => {
      toggleAuthView("register", elements);
    });
  }

  if (elements.showLoginBtn) {
    elements.showLoginBtn.addEventListener("click", () => {
      toggleAuthView("login", elements);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      hideAuthMessage(elements.messageEl);
      elements.loginEmailInput?.classList.remove("is-invalid");
      elements.loginPasswordInput?.classList.remove("is-invalid");

      const email = elements.loginEmailInput
        ? elements.loginEmailInput.value.trim().toLowerCase()
        : "";
      const password = elements.loginPasswordInput
        ? elements.loginPasswordInput.value
        : "";
      const role = elements.loginRoleSelect
        ? elements.loginRoleSelect.value
        : "student";

      if (!email || !password) {
        if (!email) elements.loginEmailInput?.classList.add("is-invalid");
        if (!password) elements.loginPasswordInput?.classList.add("is-invalid");
        showAuthMessage(
          elements.messageEl,
          "Please enter both email and password.",
          "error",
        );
        return;
      }

      if (!isValidEmail(email)) {
        elements.loginEmailInput?.classList.add("is-invalid");
        showAuthMessage(
          elements.messageEl,
          "Please enter a valid email address (e.g., name@example.com).",
          "error",
        );
        return;
      }

      const users = read(KEYS.users, []);
      const matchedUser = users.find(
        (u) =>
          u.email.toLowerCase() === email &&
          u.password === password &&
          u.role === role,
      );

      if (!matchedUser) {
        elements.loginEmailInput?.classList.add("is-invalid");
        elements.loginPasswordInput?.classList.add("is-invalid");
        showAuthMessage(
          elements.messageEl,
          "Invalid data. No matching account found.",
          "error",
        );
        return;
      }

      save(KEYS.current, matchedUser);
      showAuthMessage(
        elements.messageEl,
        "Signed in successfully! Redirecting...",
        "success",
      );
      setTimeout(() => redirectByRole(matchedUser.role), 400);
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      hideAuthMessage(elements.messageEl);
      elements.regEmailInput?.classList.remove("is-invalid");

      const name = elements.regNameInput
        ? elements.regNameInput.value.trim()
        : "";
      const phone = elements.regPhoneInput
        ? elements.regPhoneInput.value.trim()
        : "";
      const email = elements.regEmailInput
        ? elements.regEmailInput.value.trim().toLowerCase()
        : "";
      const password = elements.regPasswordInput
        ? elements.regPasswordInput.value
        : "";
      const role = elements.regRoleSelect
        ? elements.regRoleSelect.value
        : "student";

      if (!name || !phone || !email || !password) {
        showAuthMessage(
          elements.messageEl,
          "Please fill in all required fields.",
          "error",
        );
        return;
      }

      if (!isValidEmail(email)) {
        elements.regEmailInput?.classList.add("is-invalid");
        showAuthMessage(
          elements.messageEl,
          "Please enter a valid email address.",
          "error",
        );
        return;
      }

      const users = read(KEYS.users, []);
      const emailExists = users.some((u) => u.email.toLowerCase() === email);
      if (emailExists) {
        elements.regEmailInput?.classList.add("is-invalid");
        showAuthMessage(
          elements.messageEl,
          "This email is already registered.",
          "error",
        );
        return;
      }

      const newUser = {
        id:
          role === "admin"
            ? `ADMIN${Date.now().toString().slice(-4)}`
            : `2026${Date.now().toString().slice(-4)}`,
        name,
        phone,
        email,
        password,
        role,
        ...(role === "student"
          ? { completedCourses: [], registeredCourses: [] }
          : {}),
      };

      users.push(newUser);
      save(KEYS.users, users);
      save(KEYS.current, newUser);

      showAuthMessage(
        elements.messageEl,
        "Account created! Redirecting...",
        "success",
      );
      setTimeout(() => redirectByRole(newUser.role), 400);
    });
  }
}

function getCurrentUser() {
  const current = read(KEYS.current, null);
  if (!current) return null;
  const users = read(KEYS.users, []);
  const latestUser = users.find((u) => u.id === current.id);
  return latestUser || current;
}

function syncCurrentUserInUsersList(updatedUser) {
  const users = read(KEYS.users, []);
  const nextUsers = users.map((u) =>
    u.id === updatedUser.id ? updatedUser : u,
  );
  save(KEYS.users, nextUsers);
  save(KEYS.current, updatedUser);
}

function renderDashboardCourses(student, allCourses, tbodyEl, countEl) {
  const registeredCodes = student.registeredCourses || [];
  const registeredList = allCourses.filter((course) =>
    registeredCodes.includes(course.code),
  );

  if (countEl) {
    countEl.textContent = `${registeredList.length} ${registeredList.length === 1 ? "Course" : "Courses"}`;
  }

  if (!tbodyEl) return;

  if (registeredList.length === 0) {
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="4" style="text-align: center;">No registered courses yet. Go to Courses to enroll.</td>
      </tr>
    `;
    return;
  }

  tbodyEl.innerHTML = registeredList
    .map(
      (course) => `
      <tr>
        <td>${course.code}</td>
        <td>${course.title}</td>
        <td>${course.hours}</td>
        <td>
          <button type="button" class="dropbtn drop-course-btn" data-code="${course.code}">Drop</button>
        </td>
      </tr>
    `,
    )
    .join("");
}

function initDashboardPage() {
  const myCoursesBody = document.getElementById("myCoursesBody");
  const studentNameEl = document.getElementById("studentName");
  const courseCountEl = document.getElementById("courseCount");

  if (!myCoursesBody && !studentNameEl && !courseCountEl) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  if (currentUser.role !== "student") {
    window.location.href = "admin.html";
    return;
  }

  let student = currentUser;
  let courses = read(KEYS.courses, []);

  if (studentNameEl) {
    studentNameEl.textContent = student.name.toUpperCase();
  }

  renderDashboardCourses(student, courses, myCoursesBody, courseCountEl);

  if (myCoursesBody) {
    myCoursesBody.addEventListener("click", (event) => {
      const dropBtn = event.target.closest(".drop-course-btn");
      if (!dropBtn) return;

      const courseCode = dropBtn.getAttribute("data-code");
      if (!window.confirm(`Are you sure you want to drop ${courseCode}?`)) {
        return;
      }

      student = {
        ...student,
        registeredCourses: (student.registeredCourses || []).filter(
          (code) => code !== courseCode,
        ),
      };

      courses = courses.map((course) =>
        course.code === courseCode
          ? { ...course, enrolled: Math.max(0, (course.enrolled || 0) - 1) }
          : course,
      );

      save(KEYS.courses, courses);
      syncCurrentUserInUsersList(student);
      renderDashboardCourses(student, courses, myCoursesBody, courseCountEl);
    });
  }
}

function showListMessage(text, type = "error") {
  const msgEl = document.getElementById("message");
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  msgEl.hidden = false;
}

function hasScheduleConflict(newCourse, allCourses, registeredCodes) {
  const newSlots = newCourse.schedule || [];
  if (newSlots.length === 0) return false;

  const registeredCourses = allCourses.filter(
    (c) => registeredCodes.includes(c.code) && c.code !== newCourse.code,
  );

  return registeredCourses.some((regCourse) => {
    const regSlots = regCourse.schedule || [];
    return newSlots.some((slotA) =>
      regSlots.some(
        (slotB) => slotA.day === slotB.day && slotA.slot === slotB.slot,
      ),
    );
  });
}

function validateCourseRegistration(student, course, allCourses) {
  const registered = student.registeredCourses || [];
  const completed = student.completedCourses || [];

  if (course.active === false) {
    return { ok: false, reason: "This course is currently inactive." };
  }

  if (registered.includes(course.code)) {
    return { ok: false, reason: "You are already registered in this course." };
  }

  const prereqs = course.prerequisites || [];
  const missingPrereqs = prereqs.filter(
    (reqCode) => !completed.includes(reqCode),
  );
  if (missingPrereqs.length > 0) {
    return {
      ok: false,
      reason: `Missing prerequisites: ${missingPrereqs.join(", ")}.`,
    };
  }

  const availableSeats = (course.capacity || 0) - (course.enrolled || 0);
  if (availableSeats <= 0) {
    return { ok: false, reason: "No available seats left for this course." };
  }

  if (hasScheduleConflict(course, allCourses, registered)) {
    return {
      ok: false,
      reason: "Schedule conflict with one of your registered courses.",
    };
  }

  return { ok: true };
}

function renderCoursesList(courses, student, tbodyEl) {
  if (!tbodyEl) return;

  const registeredCodes = student.registeredCourses || [];
  const activeCourses = courses.filter((c) => c.active !== false);

  if (activeCourses.length === 0) {
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center;">No matching courses found.</td>
      </tr>
    `;
    return;
  }

  tbodyEl.innerHTML = activeCourses
    .map((course) => {
      const availableSeats = Math.max(
        0,
        (course.capacity || 0) - (course.enrolled || 0),
      );
      const isRegistered = registeredCodes.includes(course.code);

      return `
        <tr>
          <td>${course.code}</td>
          <td>${course.title}</td>
          <td>${course.hours}</td>
          <td>${availableSeats} / ${course.capacity}</td>
          <td>
            <a class="Dbtn" href="courseDetails.html?code=${encodeURIComponent(course.code)}">Details</a>
            <button
              type="button"
              class="Rbtn register-course-btn"
              data-code="${course.code}"
              ${isRegistered || availableSeats === 0 ? "disabled" : ""}
            >
              ${isRegistered ? "Registered" : "Register"}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function initCoursesListPage() {
  const coursesBody = document.getElementById("coursesBody");
  const searchInput = document.getElementById("searchInput");
  const filterSelect = document.getElementById("filterSelect");

  if (!coursesBody && !searchInput && !filterSelect) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  if (currentUser.role !== "student") {
    window.location.href = "admin.html";
    return;
  }

  let student = currentUser;
  let allCourses = read(KEYS.courses, []);

  function getFilteredCourses() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const dept = filterSelect ? filterSelect.value.trim().toLowerCase() : "";

    return allCourses.filter((course) => {
      const matchesDept = !dept || (course.dept || "").toLowerCase() === dept;
      const matchesQuery =
        !query ||
        course.code.toLowerCase().includes(query) ||
        course.title.toLowerCase().includes(query);
      return matchesDept && matchesQuery;
    });
  }

  function refreshView() {
    renderCoursesList(getFilteredCourses(), student, coursesBody);
  }

  refreshView();

  if (searchInput) {
    searchInput.addEventListener("input", refreshView);
  }

  if (filterSelect) {
    filterSelect.addEventListener("change", refreshView);
  }

  if (coursesBody) {
    coursesBody.addEventListener("click", (event) => {
      const regBtn = event.target.closest(".register-course-btn");
      if (!regBtn) return;

      const courseCode = regBtn.getAttribute("data-code");
      const targetCourse = allCourses.find((c) => c.code === courseCode);
      if (!targetCourse) return;

      const check = validateCourseRegistration(
        student,
        targetCourse,
        allCourses,
      );
      if (!check.ok) {
        showListMessage(check.reason, "error");
        return;
      }

      student = {
        ...student,
        registeredCourses: [
          ...(student.registeredCourses || []),
          targetCourse.code,
        ],
      };

      allCourses = allCourses.map((c) =>
        c.code === targetCourse.code
          ? { ...c, enrolled: (c.enrolled || 0) + 1 }
          : c,
      );

      save(KEYS.courses, allCourses);
      syncCurrentUserInUsersList(student);
      showListMessage(
        `Registered in ${targetCourse.code} successfully!`,
        "success",
      );
      refreshView();
    });
  }
}

function showDetailsMessage(text, type = "error") {
  const msgEl = document.getElementById("message");
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  msgEl.hidden = false;
}

function formatCourseScheduleText(scheduleSlots) {
  if (!Array.isArray(scheduleSlots) || scheduleSlots.length === 0) {
    return "TBA";
  }
  return scheduleSlots
    .map((slot) => `${slot.day.toUpperCase()} ${slot.slot}`)
    .join(" | ");
}

function renderCourseDetails(course, student) {
  const codeEl = document.getElementById("courseCode");
  const titleEl = document.getElementById("courseTitle");
  const descEl = document.getElementById("courseDescription");
  const prereqEl = document.getElementById("coursePrereq");
  const instructorEl = document.getElementById("courseInstructor");
  const hoursEl = document.getElementById("courseHours");
  const capacityEl = document.getElementById("courseCapacity");
  const seatsEl = document.getElementById("courseSeats");
  const progressFillEl = document.getElementById("progressFill");
  const progressTextEl = document.getElementById("progressText");
  const registerBtn = document.getElementById("registerBtn");

  const capacity = course.capacity || 0;
  const enrolled = course.enrolled || 0;
  const availableSeats = Math.max(0, capacity - enrolled);
  const percent =
    capacity > 0 ? Math.min(100, Math.round((enrolled / capacity) * 100)) : 0;
  const isRegistered = (student.registeredCourses || []).includes(course.code);

  if (codeEl) codeEl.textContent = course.code;
  if (titleEl) titleEl.textContent = course.title;
  if (descEl)
    descEl.textContent = course.description || "No description available.";
  if (prereqEl) {
    prereqEl.textContent =
      course.prerequisites && course.prerequisites.length > 0
        ? course.prerequisites.join(", ")
        : "None";
  }
  if (instructorEl) {
    instructorEl.textContent = `${course.instructor || "TBA"} — ${formatCourseScheduleText(course.schedule)}`;
  }
  if (hoursEl) hoursEl.textContent = `${course.hours} Hours`;
  if (capacityEl) capacityEl.textContent = `${capacity} Students`;
  if (seatsEl) seatsEl.textContent = `${availableSeats} Seats`;

  if (progressFillEl) {
    progressFillEl.style.width = `${percent}%`;
  }
  if (progressTextEl) {
    progressTextEl.textContent = `${enrolled} / ${capacity} enrolled (${percent}%)`;
  }

  if (registerBtn) {
    if (isRegistered) {
      registerBtn.textContent = "Already Registered";
      registerBtn.disabled = true;
    } else if (course.active === false) {
      registerBtn.textContent = "Inactive Course";
      registerBtn.disabled = true;
    } else if (availableSeats <= 0) {
      registerBtn.textContent = "Course Full";
      registerBtn.disabled = true;
    } else {
      registerBtn.textContent = "Register For This Course";
      registerBtn.disabled = false;
    }
  }
}

function initCourseDetailsPage() {
  const courseCodeEl = document.getElementById("courseCode");
  const registerBtn = document.getElementById("registerBtn");

  if (!courseCodeEl && !registerBtn) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  if (currentUser.role !== "student") {
    window.location.href = "admin.html";
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const targetCode = params.get("code");

  let student = currentUser;
  let allCourses = read(KEYS.courses, []);
  let course = allCourses.find((c) => c.code === targetCode);

  if (!course) {
    if (courseCodeEl) courseCodeEl.textContent = "Course Not Found";
    if (registerBtn) registerBtn.disabled = true;
    showDetailsMessage(
      "Please select a valid course from the courses list.",
      "error",
    );
    return;
  }

  renderCourseDetails(course, student);

  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      allCourses = read(KEYS.courses, []);
      course = allCourses.find((c) => c.code === targetCode);
      if (!course) return;

      const check = validateCourseRegistration(student, course, allCourses);
      if (!check.ok) {
        showDetailsMessage(check.reason, "error");
        return;
      }

      student = {
        ...student,
        registeredCourses: [...(student.registeredCourses || []), course.code],
      };

      allCourses = allCourses.map((c) =>
        c.code === course.code ? { ...c, enrolled: (c.enrolled || 0) + 1 } : c,
      );
      course = allCourses.find((c) => c.code === targetCode);

      save(KEYS.courses, allCourses);
      syncCurrentUserInUsersList(student);
      showDetailsMessage(
        `Registered in ${course.code} successfully!`,
        "success",
      );
      renderCourseDetails(course, student);
    });
  }
}

function showScheduleMessage(text, type = "error") {
  const msgEl = document.getElementById("scheduleMessage");
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  msgEl.hidden = false;
}

function renderWeeklySchedule(student, allCourses) {
  const scheduleBody = document.getElementById("scheduleBody");
  if (!scheduleBody) return;

  const cells = scheduleBody.querySelectorAll(".sched-cell");
  cells.forEach((cell) => {
    cell.innerHTML = "";
    delete cell.dataset.hasCourse;
    cell.classList.remove("sched-course", "sched-conflict");
  });

  const registeredCodes = student.registeredCourses || [];
  const registeredCourses = allCourses.filter((c) =>
    registeredCodes.includes(c.code),
  );

  if (registeredCourses.length === 0) {
    showScheduleMessage(
      "You have no registered courses yet to display on your schedule.",
      "error",
    );
    return;
  }

  let hasConflict = false;
  let unmappedSlot = false;

  registeredCourses.forEach((course) => {
    const slots = course.schedule || [];
    slots.forEach(({ day, slot }) => {
      if (!VALID_SCHEDULE_SLOTS.includes(slot)) {
        unmappedSlot = true;
      }

      const targetCell = scheduleBody.querySelector(
        `.sched-cell[data-day="${day}"][data-slot="${slot}"]`,
      );
      if (!targetCell) return;

      if (targetCell.dataset.hasCourse === "true") {
        hasConflict = true;
        targetCell.classList.remove("sched-course");
        targetCell.classList.add("sched-conflict");
        targetCell.innerHTML += `<div>Conflict: ${course.code}</div>`;
      } else {
        targetCell.dataset.hasCourse = "true";
        targetCell.classList.add("sched-course");
        targetCell.innerHTML = `
          <span class="sched-course-code">${course.code}</span>
          <span class="sched-course-name">${course.title}</span>
        `;
      }
    });
  });

  cells.forEach((cell) => {
    delete cell.dataset.hasCourse;
  });

  if (hasConflict) {
    showScheduleMessage(
      "Warning: Overlapping courses detected in your weekly schedule.",
      "error",
    );
  } else if (unmappedSlot) {
    showScheduleMessage(
      "Note: Some registered course slots are outside the displayed timetable hours (09:00, 11:00, 13:00).",
      "error",
    );
  }
}

function initWeeklySchedulePage() {
  const scheduleBody = document.getElementById("scheduleBody");
  if (!scheduleBody) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  if (currentUser.role !== "student") {
    window.location.href = "admin.html";
    return;
  }

  const allCourses = read(KEYS.courses, []);
  renderWeeklySchedule(currentUser, allCourses);
}

function showAdminMessage(text, type = "error") {
  const msgEl = document.getElementById("adminMessage");
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  msgEl.hidden = false;
}

function parseScheduleInput(rawText) {
  const clean = (rawText || "").trim().toLowerCase();
  if (!clean) return [];

  const slotMatch = clean.match(/(\d{1,2}:\d{2})/);
  const slot = slotMatch ? slotMatch[1].padStart(5, "0") : "09:00";

  const daysList = ["sun", "mon", "tue", "wed", "thu"];
  const matchedDays = daysList.filter((day) => clean.includes(day));

  if (matchedDays.length === 0) {
    return [{ day: "sun", slot }];
  }

  return matchedDays.map((day) => ({ day, slot }));
}

function formatScheduleForInput(scheduleSlots) {
  if (!Array.isArray(scheduleSlots) || scheduleSlots.length === 0) return "";
  const days = scheduleSlots
    .map((s) => s.day.charAt(0).toUpperCase() + s.day.slice(1))
    .join("/");
  return `${days} ${scheduleSlots[0].slot}`;
}

function renderAdminCourses(courses, tbodyEl) {
  if (!tbodyEl) return;

  if (courses.length === 0) {
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center;">No courses available. Use the form above to add one.</td>
      </tr>
    `;
    return;
  }

  tbodyEl.innerHTML = courses
    .map((course) => {
      const isActive = course.active !== false;
      const availableSeats = Math.max(
        0,
        (course.capacity || 0) - (course.enrolled || 0),
      );

      return `
        <tr>
          <td>${course.code}</td>
          <td>${course.title}</td>
          <td>${course.hours}</td>
          <td>${availableSeats} / ${course.capacity}</td>
          <td>
            <span class="status-badge ${isActive ? "status-active" : "status-inactive"}">
              ${isActive ? "Active" : "Inactive"}
            </span>
          </td>
          <td>
            <button type="button" class="Dbtn edit-course-btn" data-code="${course.code}">Edit</button>
            <button type="button" class="Rbtn delete-course-btn" data-code="${course.code}">Delete</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderAdminStudentsReport(users, tbodyEl) {
  if (!tbodyEl) return;

  const students = users.filter((u) => u.role === "student");

  if (students.length === 0) {
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="3" style="text-align: center;">No student accounts registered yet.</td>
      </tr>
    `;
    return;
  }

  tbodyEl.innerHTML = students
    .map((student) => {
      const count = (student.registeredCourses || []).length;
      return `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${count} ${count === 1 ? "course" : "courses"}</td>
        </tr>
      `;
    })
    .join("");
}

function initAdminPage() {
  const courseForm = document.getElementById("courseForm");
  const adminCoursesBody = document.getElementById("adminCoursesBody");
  const adminStudentsBody = document.getElementById("adminStudentsBody");

  if (!courseForm && !adminCoursesBody && !adminStudentsBody) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }
  if (currentUser.role !== "admin") {
    window.location.href = "dashboard.html";
    return;
  }

  const editingIdInput = document.getElementById("editingCourseId");
  const formTitleEl = document.getElementById("courseFormTitle");
  const codeInput = document.getElementById("courseCodeInput");
  const titleInput = document.getElementById("courseTitleInput");
  const deptInput = document.getElementById("courseDeptInput");
  const hoursInput = document.getElementById("courseHoursInput");
  const capInput = document.getElementById("courseCapInput");
  const prereqInput = document.getElementById("coursePrereqInput");
  const scheduleInput = document.getElementById("courseScheduleInput");
  const statusInput = document.getElementById("courseStatusInput");
  const saveBtn = document.getElementById("saveCourseBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");

  let courses = read(KEYS.courses, []);
  let users = read(KEYS.users, []);

  function resetCourseForm() {
    if (courseForm) courseForm.reset();
    if (editingIdInput) editingIdInput.value = "";
    if (codeInput) codeInput.disabled = false;
    if (formTitleEl) formTitleEl.textContent = "Add Course";
    if (saveBtn) saveBtn.textContent = "Save Course";
    if (cancelEditBtn) cancelEditBtn.hidden = true;
  }

  function refreshAdminViews() {
    courses = read(KEYS.courses, []);
    users = read(KEYS.users, []);
    renderAdminCourses(courses, adminCoursesBody);
    renderAdminStudentsReport(users, adminStudentsBody);
  }

  refreshAdminViews();

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", () => {
      resetCourseForm();
      showAdminMessage("Edit cancelled.", "success");
    });
  }

  if (courseForm) {
    courseForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const originalCode = editingIdInput
        ? editingIdInput.value.trim().toUpperCase()
        : "";
      const code = codeInput.value.trim().toUpperCase();
      const title = titleInput.value.trim();
      const dept = deptInput.value;
      const hours = Number(hoursInput.value);
      const capacity = Number(capInput.value);
      const prerequisites = prereqInput.value
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
      const schedule = parseScheduleInput(scheduleInput.value);
      const active = statusInput.value === "active";

      if (
        !code ||
        !title ||
        !hours ||
        hours <= 0 ||
        !capacity ||
        capacity <= 0
      ) {
        showAdminMessage(
          "Please enter valid course code, name, hours, and capacity.",
          "error",
        );
        return;
      }

      const hasUnsupportedSlot = schedule.some(
        (s) => !VALID_SCHEDULE_SLOTS.includes(s.slot),
      );

      if (originalCode) {
        courses = courses.map((c) => {
          if (c.code !== originalCode) return c;
          return {
            ...c,
            title,
            dept,
            hours,
            capacity,
            enrolled: Math.min(c.enrolled || 0, capacity),
            prerequisites,
            schedule,
            active,
          };
        });
        save(KEYS.courses, courses);
        resetCourseForm();
        showAdminMessage(
          hasUnsupportedSlot
            ? `Course ${originalCode} updated! Note: Only 09:00, 11:00, and 13:00 appear on the weekly schedule grid.`
            : `Course ${originalCode} updated successfully!`,
          "success",
        );
        refreshAdminViews();
        return;
      }

      const duplicate = courses.some((c) => c.code.toUpperCase() === code);
      if (duplicate) {
        showAdminMessage(`Course code ${code} already exists.`, "error");
        return;
      }

      const newCourse = {
        code,
        title,
        dept,
        hours,
        capacity,
        enrolled: 0,
        prerequisites,
        instructor: "TBA",
        schedule,
        description: `${title} (${dept.toUpperCase()}) course.`,
        active,
      };

      courses.push(newCourse);
      save(KEYS.courses, courses);
      resetCourseForm();
      showAdminMessage(
        hasUnsupportedSlot
          ? `Course ${code} added! Note: Only 09:00, 11:00, and 13:00 appear on the weekly schedule grid.`
          : `Course ${code} added successfully!`,
        "success",
      );
      refreshAdminViews();
    });
  }

  if (adminCoursesBody) {
    adminCoursesBody.addEventListener("click", (event) => {
      const editBtn = event.target.closest(".edit-course-btn");
      const deleteBtn = event.target.closest(".delete-course-btn");

      if (editBtn) {
        const code = editBtn.getAttribute("data-code");
        const target = courses.find((c) => c.code === code);
        if (!target) return;

        if (editingIdInput) editingIdInput.value = target.code;
        if (codeInput) {
          codeInput.value = target.code;
          codeInput.disabled = true;
        }
        if (titleInput) titleInput.value = target.title;
        if (deptInput) deptInput.value = target.dept || "cs";
        if (hoursInput) hoursInput.value = target.hours;
        if (capInput) capInput.value = target.capacity;
        if (prereqInput)
          prereqInput.value = (target.prerequisites || []).join(", ");
        if (scheduleInput)
          scheduleInput.value = formatScheduleForInput(target.schedule);
        if (statusInput)
          statusInput.value = target.active === false ? "inactive" : "active";
        if (formTitleEl)
          formTitleEl.textContent = `Edit Course (${target.code})`;
        if (saveBtn) saveBtn.textContent = "Update Course";
        if (cancelEditBtn) cancelEditBtn.hidden = false;
        courseForm.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (deleteBtn) {
        const code = deleteBtn.getAttribute("data-code");
        if (
          !window.confirm(`Are you sure you want to delete course ${code}?`)
        ) {
          return;
        }

        courses = courses.filter((c) => c.code !== code);
        save(KEYS.courses, courses);

        const updatedUsers = users.map((u) => {
          if (u.role !== "student") return u;
          return {
            ...u,
            registeredCourses: (u.registeredCourses || []).filter(
              (cCode) => cCode !== code,
            ),
          };
        });
        save(KEYS.users, updatedUsers);

        const activeUser = read(KEYS.current, null);
        if (activeUser && activeUser.role === "student") {
          const refreshedActive = updatedUsers.find(
            (u) => u.id === activeUser.id,
          );
          if (refreshedActive) save(KEYS.current, refreshedActive);
        }

        showAdminMessage(
          `Course ${code} deleted and removed from student registrations.`,
          "success",
        );
        refreshAdminViews();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  initTheme();
  initLogout();
  initAuthPage();
  initDashboardPage();
  initCoursesListPage();
  initCourseDetailsPage();
  initWeeklySchedulePage();
  initAdminPage();
});

function showProfileMessage(text, type = "error") {
  const msgEl = document.getElementById("profileMessage");
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `message ${type}`;
  msgEl.hidden = false;
}

function hideProfileMessage() {
  const msgEl = document.getElementById("profileMessage");
  if (!msgEl) return;
  msgEl.textContent = "";
  msgEl.hidden = true;
}

function renderProfileDetails(user) {
  const nameEl = document.getElementById("profileNameText");
  const idEl = document.getElementById("profileIdText");
  const emailEl = document.getElementById("profileEmailText");
  const phoneEl = document.getElementById("profilePhoneText");

  if (nameEl) nameEl.textContent = user.name;
  if (idEl) idEl.textContent = user.id;
  if (emailEl) emailEl.textContent = user.email;
  if (phoneEl) phoneEl.textContent = user.phone;
}

function initProfileCard() {
  const card = document.getElementById("profileCard");
  const view = document.getElementById("profileView");
  const form = document.getElementById("profileForm");
  const editBtn = document.getElementById("profileEditBtn");
  const cancelBtn = document.getElementById("profileCancelBtn");
  const nameInput = document.getElementById("profileNameInput");
  const phoneInput = document.getElementById("profilePhoneInput");
  const emailInput = document.getElementById("profileEmailInput");
  const passwordInput = document.getElementById("profilePasswordInput");

  if (!card || !view || !form) return;
  if (!editBtn || !cancelBtn) return;
  if (!nameInput || !phoneInput || !emailInput || !passwordInput) return;

  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const inputs = [nameInput, phoneInput, emailInput, passwordInput];

  function clearInvalid() {
    inputs.forEach((input) => input.classList.remove("is-invalid"));
  }

  function showReadOnlyView() {
    form.hidden = true;
    view.hidden = false;
    passwordInput.value = "";
    clearInvalid();
  }

  renderProfileDetails(currentUser);

  editBtn.addEventListener("click", () => {
    const user = getCurrentUser();
    if (!user) return;

    hideProfileMessage();
    clearInvalid();
    nameInput.value = user.name;
    phoneInput.value = user.phone;
    emailInput.value = user.email;
    passwordInput.value = "";
    view.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });

  cancelBtn.addEventListener("click", () => {
    hideProfileMessage();
    showReadOnlyView();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hideProfileMessage();
    clearInvalid();

    const user = getCurrentUser();
    if (!user) return;

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!name) {
      nameInput.classList.add("is-invalid");
      showProfileMessage("Name cannot be empty.", "error");
      return;
    }

    if (!phone) {
      phoneInput.classList.add("is-invalid");
      showProfileMessage("Phone cannot be empty.", "error");
      return;
    }

    if (!email || !isValidEmail(email)) {
      emailInput.classList.add("is-invalid");
      showProfileMessage("Please enter a valid email address.", "error");
      return;
    }

    const users = read(KEYS.users, []);
    const emailTaken = users.some(
      (u) => u.id !== user.id && u.email.toLowerCase() === email,
    );
    if (emailTaken) {
      emailInput.classList.add("is-invalid");
      showProfileMessage(
        "This email is already used by another account.",
        "error",
      );
      return;
    }

    if (password && password.length < 3) {
      passwordInput.classList.add("is-invalid");
      showProfileMessage("Password must be at least 3 characters.", "error");
      return;
    }

    const updatedUser = {
      ...user,
      name,
      phone,
      email,
      password: password || user.password,
    };

    syncCurrentUserInUsersList(updatedUser);
    renderProfileDetails(updatedUser);

    const studentNameEl = document.getElementById("studentName");
    if (studentNameEl)
      studentNameEl.textContent = updatedUser.name.toUpperCase();

    showReadOnlyView();
    showProfileMessage("Profile updated successfully!", "success");
  });
}

document.addEventListener("DOMContentLoaded", initProfileCard);
