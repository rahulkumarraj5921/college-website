let courses = [];
let notices = [];
let faculty = [];
let savedCourses = [];
let currentNoticeCat = "all";
let tickerPos = 0;
let todayEnquiries = 14;

const courseList = document.getElementById("courseList");
const noticeList = document.getElementById("noticeList");
const facultyList = document.getElementById("facultyList");
const searchInput = document.getElementById("searchInput");
const deptSelect = document.getElementById("deptSelect");
const resetBtn = document.getElementById("resetBtn");
const courseCount = document.getElementById("courseCount");
const savedCount = document.getElementById("savedCount");
const savedCount2 = document.getElementById("savedCount2");
const stuCourse = document.getElementById("stuCourse");
const tickerText = document.getElementById("tickerText");
const clockEl = document.getElementById("clock");
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const topBtn = document.getElementById("topBtn");
const toast = document.getElementById("toast");
const courseModal = document.getElementById("courseModal");
const mApplyBtn = document.getElementById("mApplyBtn");

// Load data from data.json
async function loadData() {
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error("Failed to load data.json");
    const data = await res.json();
    setupPage(data);
  } catch (err) {
    // Fallback if index.html is opened directly without Live Server
    setupPage(backupData);
  }
}

function setupPage(data) {
  courses = data.courses || [];
  notices = data.notices || [];
  faculty = data.faculty || [];

  fillCourseDropdown();
  showCourses(courses);
  showNotices();
  showFaculty();
  startTicker();
}

function showCourses(list) {
  courseList.innerHTML = "";
  courseCount.textContent = "Showing " + list.length + " of " + courses.length + " courses";

  if (list.length === 0) {
    courseList.innerHTML = '<div class="empty-msg">No courses found. Try another keyword.</div>';
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    const isSaved = savedCourses.includes(c.id);

    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML =
      '<div>' +
        '<div class="course-top">' +
          '<span class="code-tag">' + c.id + '</span>' +
          '<span class="dept-name">' + c.department + '</span>' +
        '</div>' +
        '<h3>' + c.title + '</h3>' +
        '<p>' + c.description + '</p>' +
        '<div class="course-info">' +
          '<div><strong>Duration:</strong> ' + c.duration + '</div>' +
          '<div><strong>Seats:</strong> ' + c.seats + ' | <strong>Fee:</strong> ' + c.fee + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="course-btns">' +
        '<button type="button" class="btn btn-sm btn-light details-btn" data-id="' + c.id + '">Details</button>' +
        '<button type="button" class="btn btn-sm ' + (isSaved ? "btn-saved" : "btn-gold") + ' save-btn" data-id="' + c.id + '">' +
          (isSaved ? "Shortlisted" : "Shortlist") +
        '</button>' +
      '</div>';

    courseList.appendChild(card);
  }
}

function filterCourses() {
  const text = searchInput.value.trim().toLowerCase();
  const dept = deptSelect.value;

  const result = courses.filter(function (c) {
    const matchDept = dept === "all" || c.department === dept;
    const matchText =
      c.title.toLowerCase().includes(text) ||
      c.department.toLowerCase().includes(text) ||
      c.id.toLowerCase().includes(text) ||
      c.description.toLowerCase().includes(text);
    return matchDept && matchText;
  });

  showCourses(result);
}

function showNotices() {
  noticeList.innerHTML = "";
  const list = currentNoticeCat === "all"
    ? notices
    : notices.filter(function (n) { return n.category === currentNoticeCat; });

  if (list.length === 0) {
    noticeList.innerHTML = '<div class="empty-msg">No notices in this category.</div>';
    return;
  }

  list.forEach(function (n) {
    const item = document.createElement("article");
    item.className = "notice-card";
    item.innerHTML =
      '<div class="notice-top">' +
        '<div><span class="code-tag">' + n.category + '</span>' +
          (n.isNew ? '<span class="new-badge">NEW</span>' : '') +
        '</div>' +
        '<span>' + formatDate(n.date) + '</span>' +
      '</div>' +
      '<h3>' + n.title + '</h3>' +
      '<p>' + n.summary + '</p>';
    noticeList.appendChild(item);
  });
}

function showFaculty() {
  facultyList.innerHTML = "";
  faculty.forEach(function (f) {
    const cleanName = f.name.replace("Dr. ", "").replace("Prof. ", "");
    const parts = cleanName.split(" ");
    const initials = (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();

    const card = document.createElement("article");
    card.className = "faculty-card";
    card.innerHTML =
      '<div class="avatar">' + initials + '</div>' +
      '<div>' +
        '<h3>' + f.name + '</h3>' +
        '<div class="f-role">' + f.designation + '</div>' +
        '<p class="f-meta">' + f.department + '</p>' +
        '<p class="f-meta">' + f.qualification + ' | ' + f.experience + '</p>' +
      '</div>';
    facultyList.appendChild(card);
  });
}

function fillCourseDropdown() {
  stuCourse.innerHTML = '<option value="">-- Choose Course --</option>';
  courses.forEach(function (c) {
    const opt = document.createElement("option");
    opt.value = c.title;
    opt.textContent = c.title + " (" + c.id + ")";
    stuCourse.appendChild(opt);
  });
}

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function startTicker() {
  if (notices.length === 0) return;
  function nextItem() {
    const n = notices[tickerPos];
    tickerText.textContent = n.title + " (" + formatDate(n.date) + ")";
    tickerPos = (tickerPos + 1) % notices.length;
  }
  nextItem();
  setInterval(nextItem, 4000);
}

function openModal(id) {
  const c = courses.find(function (item) { return item.id === id; });
  if (!c) return;

  document.getElementById("mCode").textContent = c.id;
  document.getElementById("mTitle").textContent = c.title;
  document.getElementById("mDesc").textContent = c.description;
  document.getElementById("mDept").textContent = c.department;
  document.getElementById("mDuration").textContent = c.duration;
  document.getElementById("mSeats").textContent = c.seats;
  document.getElementById("mFee").textContent = c.fee;
  document.getElementById("mElig").textContent = c.eligibility;

  mApplyBtn.setAttribute("data-course", c.title);
  courseModal.style.display = "flex";
}

function closeModal() {
  courseModal.style.display = "none";
}

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
}

function formatDate(str) {
  const d = new Date(str);
  if (isNaN(d.getTime())) return str;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

// Form validation
const enquiryForm = document.getElementById("enquiryForm");

function showError(inputId, errId, msg) {
  const inp = document.getElementById(inputId);
  const err = document.getElementById(errId);
  err.textContent = msg;
  if (msg) {
    inp.classList.add("bad");
  } else {
    inp.classList.remove("bad");
  }
}

function validateForm() {
  let ok = true;
  const name = document.getElementById("stuName").value.trim();
  const email = document.getElementById("stuEmail").value.trim();
  const phone = document.getElementById("stuPhone").value.trim();
  const course = stuCourse.value;
  const msg = document.getElementById("stuMsg").value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  if (name.length < 3) {
    showError("stuName", "errName", "Enter your full name (min 3 letters).");
    ok = false;
  } else {
    showError("stuName", "errName", "");
  }

  if (!emailRegex.test(email)) {
    showError("stuEmail", "errEmail", "Enter a valid email address.");
    ok = false;
  } else {
    showError("stuEmail", "errEmail", "");
  }

  if (!phoneRegex.test(phone)) {
    showError("stuPhone", "errPhone", "Enter a valid 10-digit mobile number.");
    ok = false;
  } else {
    showError("stuPhone", "errPhone", "");
  }

  if (course === "") {
    showError("stuCourse", "errCourse", "Please select a course.");
    ok = false;
  } else {
    showError("stuCourse", "errCourse", "");
  }

  if (msg.length < 10) {
    showError("stuMsg", "errMsg", "Write at least 10 characters.");
    ok = false;
  } else {
    showError("stuMsg", "errMsg", "");
  }

  return ok;
}

enquiryForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const successEl = document.getElementById("formSuccess");
  successEl.textContent = "";

  if (!validateForm()) {
    showToast("Please check the form errors.");
    return;
  }

  const name = document.getElementById("stuName").value.trim();
  const course = stuCourse.value;

  todayEnquiries++;
  document.getElementById("enquiryCount").textContent = todayEnquiries;
  document.getElementById("lastEntry").style.display = "block";
  document.getElementById("lastEntryText").textContent = name + " enquired for " + course + " just now.";

  successEl.textContent = "Thank you, " + name + "! Your enquiry has been submitted.";
  showToast("Enquiry submitted successfully!");
  enquiryForm.reset();
});

// Events
searchInput.addEventListener("input", filterCourses);
deptSelect.addEventListener("change", filterCourses);

resetBtn.addEventListener("click", function () {
  searchInput.value = "";
  deptSelect.value = "all";
  filterCourses();
});

courseList.addEventListener("click", function (e) {
  const detailsBtn = e.target.closest(".details-btn");
  if (detailsBtn) {
    openModal(detailsBtn.getAttribute("data-id"));
    return;
  }

  const saveBtn = e.target.closest(".save-btn");
  if (saveBtn) {
    const id = saveBtn.getAttribute("data-id");
    const index = savedCourses.indexOf(id);
    if (index > -1) {
      savedCourses.splice(index, 1);
      showToast("Removed from shortlist.");
    } else {
      savedCourses.push(id);
      showToast("Added to shortlist.");
    }
    savedCount.textContent = savedCourses.length;
    savedCount2.textContent = savedCourses.length;
    filterCourses();
  }
});

const tabBtns = document.querySelectorAll(".tab-btn");
tabBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tabBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    currentNoticeCat = btn.getAttribute("data-cat");
    showNotices();
  });
});

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("mCancelBtn").addEventListener("click", closeModal);
courseModal.addEventListener("click", function (e) {
  if (e.target === courseModal) closeModal();
});

mApplyBtn.addEventListener("click", function () {
  const chosen = mApplyBtn.getAttribute("data-course");
  if (chosen) stuCourse.value = chosen;
  closeModal();
});

menuBtn.addEventListener("click", function () {
  navbar.classList.toggle("open");
});

document.querySelectorAll(".navbar a").forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("open");
  });
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Backup data when opened directly via file://
const backupData = {
  courses: [
    { id: "CSE101", title: "B.Tech in Computer Science & Engineering", department: "Engineering", duration: "4 Years", seats: 120, fee: "Rs. 45,000 / year", eligibility: "10+2 with PCM (Min 45%)", description: "Focuses on programming, data structures, web technologies, DBMS, and networking with regular lab classes." },
    { id: "CIV102", title: "B.Tech in Civil Engineering", department: "Engineering", duration: "4 Years", seats: 60, fee: "Rs. 42,000 / year", eligibility: "10+2 with PCM (Min 45%)", description: "Covers structural design, surveying, AutoCAD drafting, soil testing, and site management." },
    { id: "MEC103", title: "B.Tech in Mechanical Engineering", department: "Engineering", duration: "4 Years", seats: 60, fee: "Rs. 42,000 / year", eligibility: "10+2 with PCM (Min 45%)", description: "Includes thermodynamics, machine design, workshop practice, CNC basics, and manufacturing." },
    { id: "ELE104", title: "B.Tech in Electrical Engineering", department: "Engineering", duration: "4 Years", seats: 60, fee: "Rs. 42,000 / year", eligibility: "10+2 with PCM (Min 45%)", description: "Deals with power systems, electrical machines, circuit analysis, and control systems." },
    { id: "BCA201", title: "Bachelor of Computer Applications (BCA)", department: "Computer Applications", duration: "3 Years", seats: 90, fee: "Rs. 28,000 / year", eligibility: "10+2 with Maths or Computer Science", description: "Undergraduate IT course covering HTML/CSS/JS, Java, Python, SQL, and software project work." },
    { id: "MCA202", title: "Master of Computer Applications (MCA)", department: "Computer Applications", duration: "2 Years", seats: 60, fee: "Rs. 38,000 / year", eligibility: "Graduation with Maths at 10+2 or Degree level", description: "Postgraduate course in web development, cloud basics, software engineering, and major project." },
    { id: "DIP301", title: "Diploma in Web & Information Technology", department: "Diploma", duration: "3 Years", seats: 60, fee: "Rs. 18,000 / year", eligibility: "10th Pass with Science & Maths", description: "Skill-based diploma covering web design, JavaScript, office IT tools, and basic networking." },
    { id: "MBA401", title: "Master of Business Administration (MBA)", department: "Management", duration: "2 Years", seats: 60, fee: "Rs. 50,000 / year", eligibility: "Graduation in any stream (Min 50%)", description: "Offers Finance, HR, and Marketing specializations with case studies and summer internship." }
  ],
  notices: [
    { id: 1, title: "Semester Exam Form Last Date Extended", category: "Exam", date: "2026-12-10", isNew: true, summary: "B.Tech and BCA students can submit online exam forms without late fine till 20 Dec 2026." },
    { id: 2, title: "Spring 2027 Admission Counselling Dates", category: "Admission", date: "2026-12-08", isNew: true, summary: "Document verification starts from 5 Jan 2027 at the Administrative Block." },
    { id: 3, title: "TechUtsav 2027 Registration Open", category: "Event", date: "2026-12-05", isNew: false, summary: "Students can register for Coding, Web Design, and AutoCAD competitions." },
    { id: 4, title: "Winter Vacation Notice", category: "General", date: "2026-12-02", isNew: false, summary: "College classes will remain closed from 25 Dec 2026 to 1 Jan 2027." },
    { id: 5, title: "Internal Practical & Viva Schedule", category: "Exam", date: "2026-11-28", isNew: false, summary: "Check department notice boards for lab batch timings and exam dates." }
  ],
  faculty: [
    { name: "Dr. Rajesh Kumar Prasad", designation: "Principal & Professor", department: "Computer Science", qualification: "Ph.D. (IIT Patna)", experience: "22 Years" },
    { name: "Prof. Sunita Kumari", designation: "Head of Department", department: "Civil Engineering", qualification: "M.Tech (NIT Patna)", experience: "14 Years" },
    { name: "Prof. Amit Kumar Verma", designation: "Associate Professor", department: "Computer Applications", qualification: "M.Tech, MCA", experience: "11 Years" },
    { name: "Dr. Manoj Kumar Singh", designation: "Associate Professor", department: "Mechanical Engineering", qualification: "Ph.D. (BIT Mesra)", experience: "15 Years" },
    { name: "Prof. Priya Rani", designation: "Assistant Professor", department: "Electrical Engineering", qualification: "M.Tech", experience: "8 Years" },
    { name: "Prof. Vivek Anand", designation: "Assistant Professor", department: "Management", qualification: "MBA, NET", experience: "9 Years" }
  ]
};

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("yearNow").textContent = new Date().getFullYear();
  updateClock();
  setInterval(updateClock, 1000);
  loadData();
});
