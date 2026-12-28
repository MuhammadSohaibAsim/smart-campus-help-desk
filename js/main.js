var STORAGE_KEY = "smartCampusHelpDeskTickets";
var THEME_KEY = "smartCampusHelpDeskTheme";
var USER_KEY = "smartCampusHelpDeskUser";

var seedTickets = [
  { id: "HD-1001", title: "Wi-Fi not connecting in CS Lab 2", student: "Muhammad Sohaib Asim", roll: "FA-2023-BSCS-278", email: "fa-2023-bscs-278@lgu.edu.pk", category: "Network", priority: "High", status: "Open", department: "IT Support", location: "CS Lab 2", created: "2026-12-20", due: "2026-12-25", description: "Laptop connects to Wi-Fi but internet does not work during lab class.", comments: [{ by: "System", text: "Ticket created and assigned to IT Support.", date: "2026-12-20" }] },
  { id: "HD-1002", title: "Projector display is blurry", student: "Abdul Moez Kashif", roll: "FA-2023-BSCS-276", email: "fa-2023-bscs-276@lgu.edu.pk", category: "Hardware", priority: "Medium", status: "In Progress", department: "Lab Staff", location: "Room 204", created: "2026-12-20", due: "2026-12-26", description: "Projector screen is blurry and text is difficult to read from back seats.", comments: [{ by: "Lab Staff", text: "Technician visit is scheduled.", date: "2026-12-21" }] },
  { id: "HD-1003", title: "Google Classroom code not working", student: "Ali Hassan", roll: "FA-2023-BSCS-281", email: "fa-2023-bscs-281@lgu.edu.pk", category: "Software", priority: "High", status: "Resolved", department: "Academic Office", location: "Online", created: "2026-12-18", due: "2026-12-21", description: "Class code shows error when joining the Web Design class.", comments: [{ by: "Academic Office", text: "New class code was shared with the student.", date: "2026-12-19" }] },
  { id: "HD-1004", title: "Library book issue record is wrong", student: "Fatima Noor", roll: "FA-2023-BSCS-290", email: "fa-2023-bscs-290@lgu.edu.pk", category: "Library", priority: "Low", status: "Open", department: "Library", location: "CS Library", created: "2026-12-21", due: "2026-12-28", description: "Book was returned but the system still shows it as issued.", comments: [{ by: "System", text: "Ticket created.", date: "2026-12-21" }] },
  { id: "HD-1005", title: "Lab computer does not start", student: "Usman Tariq", roll: "FA-2023-BSCS-295", email: "fa-2023-bscs-295@lgu.edu.pk", category: "Hardware", priority: "High", status: "In Progress", department: "Lab Staff", location: "CS Lab 1", created: "2026-12-21", due: "2026-12-24", description: "Computer number 14 shows black screen after power button is pressed.", comments: [{ by: "Lab Staff", text: "RAM checking is in progress.", date: "2026-12-22" }] },
  { id: "HD-1006", title: "Fee challan not generated", student: "Ayesha Khan", roll: "FA-2023-BSCS-301", email: "fa-2023-bscs-301@lgu.edu.pk", category: "Accounts", priority: "Medium", status: "Open", department: "Accounts", location: "Student Portal", created: "2026-12-22", due: "2026-12-27", description: "Semester fee challan is not showing in the student portal.", comments: [{ by: "System", text: "Ticket created.", date: "2026-12-22" }] },
  { id: "HD-1007", title: "MS Word licence expired", student: "Bilal Ahmed", roll: "FA-2023-BSCS-310", email: "fa-2023-bscs-310@lgu.edu.pk", category: "Software", priority: "Medium", status: "Closed", department: "IT Support", location: "CS Lab 3", created: "2026-12-15", due: "2026-12-18", description: "MS Word asks for activation on lab computers.", comments: [{ by: "IT Support", text: "Licence was renewed and ticket was closed.", date: "2026-12-17" }] },
  { id: "HD-1008", title: "Broken chair in classroom", student: "Hassan Raza", roll: "FA-2023-BSCS-315", email: "fa-2023-bscs-315@lgu.edu.pk", category: "Facility", priority: "Low", status: "Resolved", department: "Admin", location: "Room 110", created: "2026-12-16", due: "2026-12-20", description: "One chair is broken and can hurt a student.", comments: [{ by: "Admin", text: "Chair was replaced.", date: "2026-12-18" }] },
  { id: "HD-1009", title: "Internet speed is very slow", student: "Mahnoor Fatima", roll: "FA-2023-BSCS-320", email: "fa-2023-bscs-320@lgu.edu.pk", category: "Network", priority: "Medium", status: "Open", department: "IT Support", location: "Library", created: "2026-12-22", due: "2026-12-27", description: "Pages load very slowly in the library during peak hours.", comments: [{ by: "System", text: "Ticket created.", date: "2026-12-22" }] },
  { id: "HD-1010", title: "Printer paper jam", student: "Omar Farooq", roll: "FA-2023-BSCS-325", email: "fa-2023-bscs-325@lgu.edu.pk", category: "Hardware", priority: "Low", status: "In Progress", department: "Lab Staff", location: "CS Office", created: "2026-12-23", due: "2026-12-26", description: "Printer stops after every two pages due to paper jam.", comments: [{ by: "Lab Staff", text: "Printer cleaning is pending.", date: "2026-12-23" }] },
  { id: "HD-1011", title: "Attendance record missing", student: "Zainab Tariq", roll: "FA-2023-BSCS-330", email: "fa-2023-bscs-330@lgu.edu.pk", category: "Academic", priority: "High", status: "Open", department: "Academic Office", location: "Department Office", created: "2026-12-23", due: "2026-12-25", description: "Attendance for last week is missing in the portal.", comments: [{ by: "System", text: "Ticket created.", date: "2026-12-23" }] },
  { id: "HD-1012", title: "Air conditioner not cooling", student: "Hamza Khalid", roll: "FA-2023-BSCS-283", email: "fa-2023-bscs-283@lgu.edu.pk", category: "Facility", priority: "Medium", status: "Resolved", department: "Admin", location: "Room 305", created: "2026-12-17", due: "2026-12-21", description: "Air conditioner runs but room remains hot.", comments: [{ by: "Admin", text: "Gas refill was completed.", date: "2026-12-20" }] }
];

function getTickets() {
  var saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTickets));
    return JSON.parse(JSON.stringify(seedTickets));
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTickets));
    return JSON.parse(JSON.stringify(seedTickets));
  }
}

function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function statusClass(status) {
  if (status === "Open") return "open";
  if (status === "In Progress") return "progress-status";
  if (status === "Resolved") return "resolved";
  return "closed";
}

function badge(text, type) {
  return "<span class=\"badge " + type + "\">" + text + "</span>";
}

function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () { toast.classList.remove("show"); }, 3200);
}

function applyTheme() {
  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark");
  }
  var btn = document.getElementById("theme-button");
  if (btn) {
    btn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
    btn.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
      btn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
      drawCharts();
    });
  }
}

function showUser() {
  var chip = document.getElementById("user-chip");
  if (!chip) return;
  var user = sessionStorage.getItem(USER_KEY);
  chip.textContent = user ? user : "Guest Student";
}

function ticketStats(tickets) {
  return {
    total: tickets.length,
    open: tickets.filter(function (t) { return t.status === "Open"; }).length,
    progress: tickets.filter(function (t) { return t.status === "In Progress"; }).length,
    resolved: tickets.filter(function (t) { return t.status === "Resolved" || t.status === "Closed"; }).length,
    high: tickets.filter(function (t) { return t.priority === "High" && t.status !== "Resolved" && t.status !== "Closed"; }).length
  };
}

function fillStats() {
  var tickets = getTickets();
  var stats = ticketStats(tickets);
  var map = {
    "stat-total": stats.total,
    "stat-open": stats.open,
    "stat-progress": stats.progress,
    "stat-resolved": stats.resolved,
    "stat-high": stats.high
  };
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.textContent = map[id];
  });
  var rate = stats.total ? Math.round(stats.resolved / stats.total * 100) : 0;
  var rateText = document.getElementById("resolve-rate");
  var rateBar = document.getElementById("resolve-bar");
  if (rateText) rateText.textContent = rate + "% resolved";
  if (rateBar) rateBar.style.width = rate + "%";
}

function recentTickets() {
  var body = document.getElementById("recent-body");
  if (!body) return;
  var tickets = getTickets().slice().sort(function (a, b) { return b.created.localeCompare(a.created); }).slice(0, 5);
  body.innerHTML = tickets.map(function (t) {
    return "<tr><td><a href=\"ticket.html?id=" + t.id + "\">" + t.id + "</a></td><td>" + t.title + "</td><td>" + t.category + "</td><td>" + badge(t.priority, t.priority.toLowerCase()) + "</td><td>" + badge(t.status, statusClass(t.status)) + "</td></tr>";
  }).join("");
}

function drawBarChart(canvas, labels, values) {
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var dark = document.body.classList.contains("dark");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  var max = Math.max.apply(null, values.concat([1]));
  var chartH = 220, baseY = 270, left = 45, gap = 18;
  var barW = (canvas.width - left - 20 - gap * (values.length - 1)) / values.length;
  ctx.strokeStyle = dark ? "#8ec5f5" : "#5b6b7a";
  ctx.beginPath(); ctx.moveTo(left, 30); ctx.lineTo(left, baseY); ctx.lineTo(canvas.width - 15, baseY); ctx.stroke();
  var colors = ["#1d6fb8", "#0e7c7b", "#f2994a", "#7a5af8", "#d64541", "#2e9e62", "#5b6b7a"];
  values.forEach(function (value, i) {
    var h = value / max * chartH;
    var x = left + 12 + i * (barW + gap);
    var y = baseY - h;
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = dark ? "#ffffff" : "#1f2933";
    ctx.font = "bold 16px Arial"; ctx.textAlign = "center";
    ctx.fillText(value, x + barW / 2, y - 8);
    ctx.font = "13px Arial";
    ctx.fillText(labels[i], x + barW / 2, baseY + 22);
  });
}

function drawDonut(canvas, values) {
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  var colors = ["#d64541", "#f2b84b", "#2e9e62", "#7a8a99"];
  var total = values.reduce(function (a, b) { return a + b; }, 0) || 1;
  var start = -Math.PI / 2;
  values.forEach(function (value, i) {
    var angle = value / total * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(190, 160);
    ctx.arc(190, 160, 125, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    start += angle;
  });
  ctx.beginPath();
  ctx.arc(190, 160, 68, 0, Math.PI * 2);
  ctx.fillStyle = document.body.classList.contains("dark") ? "#16283f" : "#ffffff";
  ctx.fill();
  ctx.fillStyle = document.body.classList.contains("dark") ? "#ffffff" : "#102a4c";
  ctx.font = "bold 30px Arial"; ctx.textAlign = "center";
  ctx.fillText(total, 190, 158);
  ctx.font = "15px Arial";
  ctx.fillText("tickets", 190, 184);
}

function drawCharts() {
  var tickets = getTickets();
  var categories = ["Network", "Hardware", "Software", "Library", "Accounts", "Facility", "Academic"];
  var values = categories.map(function (cat) {
    return tickets.filter(function (t) { return t.category === cat; }).length;
  });
  drawBarChart(document.getElementById("category-chart"), categories, values);
  var stats = ticketStats(tickets);
  var closed = tickets.filter(function (t) { return t.status === "Closed"; }).length;
  var resolved = tickets.filter(function (t) { return t.status === "Resolved"; }).length;
  drawDonut(document.getElementById("status-chart"), [stats.open, stats.progress, resolved, closed]);
}

var currentPage = 1;
var pageSize = 5;

function filteredTickets() {
  var tickets = getTickets();
  var search = document.getElementById("ticket-search");
  var status = document.getElementById("status-filter");
  var category = document.getElementById("category-filter");
  var priority = document.getElementById("priority-filter");
  var sort = document.getElementById("sort-filter");
  var word = search ? search.value.toLowerCase() : "";
  var result = tickets.filter(function (t) {
    var text = (t.id + " " + t.title + " " + t.student + " " + t.roll + " " + t.location).toLowerCase();
    return text.indexOf(word) !== -1 &&
      (!status || status.value === "all" || t.status === status.value) &&
      (!category || category.value === "all" || t.category === category.value) &&
      (!priority || priority.value === "all" || t.priority === priority.value);
  });
  if (sort) {
    if (sort.value === "newest") result.sort(function (a, b) { return b.created.localeCompare(a.created); });
    if (sort.value === "oldest") result.sort(function (a, b) { return a.created.localeCompare(b.created); });
    if (sort.value === "due") result.sort(function (a, b) { return a.due.localeCompare(b.due); });
    if (sort.value === "priority") {
      var order = { High: 1, Medium: 2, Low: 3 };
      result.sort(function (a, b) { return order[a.priority] - order[b.priority]; });
    }
  }
  return result;
}

function renderTickets() {
  var body = document.getElementById("tickets-body");
  if (!body) return;
  var tickets = filteredTickets();
  var pages = Math.max(1, Math.ceil(tickets.length / pageSize));
  if (currentPage > pages) currentPage = pages;
  var start = (currentPage - 1) * pageSize;
  var pageTickets = tickets.slice(start, start + pageSize);
  var count = document.getElementById("ticket-count");
  if (count) count.textContent = tickets.length + " ticket(s) found";
  if (!pageTickets.length) {
    body.innerHTML = "<tr><td colspan=\"8\">No ticket matches your search. Please change the filters.</td></tr>";
  } else {
    body.innerHTML = pageTickets.map(function (t) {
      return "<tr>" +
        "<td><a href=\"ticket.html?id=" + t.id + "\"><strong>" + t.id + "</strong></a></td>" +
        "<td><strong>" + t.title + "</strong><br><small>" + t.student + " | " + t.roll + "</small></td>" +
        "<td>" + t.category + "<br><small>" + t.location + "</small></td>" +
        "<td>" + badge(t.priority, t.priority.toLowerCase()) + "</td>" +
        "<td>" + badge(t.status, statusClass(t.status)) + "</td>" +
        "<td>" + t.created + "</td><td>" + t.due + "</td>" +
        "<td><div class=\"row-actions\">" +
        "<a class=\"button small light\" href=\"ticket.html?id=" + t.id + "\">View</a>" +
        "<a class=\"button small\" href=\"new-ticket.html?edit=" + t.id + "\">Edit</a>" +
        "<button class=\"button small danger\" type=\"button\" data-delete=\"" + t.id + "\">Delete</button>" +
        "</div></td></tr>";
    }).join("");
  }
  var pageInfo = document.getElementById("page-info");
  if (pageInfo) pageInfo.textContent = "Page " + currentPage + " of " + pages;
  body.querySelectorAll("[data-delete]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (confirm("Delete ticket " + btn.dataset.delete + "?")) {
        saveTickets(getTickets().filter(function (t) { return t.id !== btn.dataset.delete; }));
        renderTickets(); fillStats(); drawCharts();
        showToast("Ticket deleted successfully.");
      }
    });
  });
}

function setupTicketList() {
  if (!document.getElementById("tickets-body")) return;
  ["ticket-search", "status-filter", "category-filter", "priority-filter", "sort-filter"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", function () { currentPage = 1; renderTickets(); });
    if (el) el.addEventListener("change", function () { currentPage = 1; renderTickets(); });
  });
  var prev = document.getElementById("prev-page");
  var next = document.getElementById("next-page");
  if (prev) prev.addEventListener("click", function () { if (currentPage > 1) { currentPage--; renderTickets(); } });
  if (next) next.addEventListener("click", function () { currentPage++; renderTickets(); });
  renderTickets();
}

function nextTicketId(tickets) {
  var max = 1000;
  tickets.forEach(function (t) {
    var n = parseInt(t.id.replace("HD-", ""), 10);
    if (n > max) max = n;
  });
  return "HD-" + (max + 1);
}

function setupTicketForm() {
  var form = document.getElementById("ticket-form");
  if (!form) return;
  var params = new URLSearchParams(window.location.search);
  var editId = params.get("edit");
  var tickets = getTickets();
  if (editId) {
    var ticket = tickets.find(function (t) { return t.id === editId; });
    if (ticket) {
      document.getElementById("form-title").textContent = "Edit Ticket " + ticket.id;
      document.getElementById("submit-text").value = "Update Ticket";
      ["title", "student", "roll", "email", "category", "priority", "department", "location", "due", "description"].forEach(function (key) {
        var el = document.getElementById(key);
        if (el) el.value = ticket[key] || "";
      });
    }
  }
  var file = document.getElementById("attachment");
  var preview = document.getElementById("preview");
  if (file && preview) {
    file.addEventListener("change", function () {
      if (file.files && file.files[0]) {
        var reader = new FileReader();
        reader.onload = function (e) {
          preview.src = e.target.result;
          preview.style.display = "block";
        };
        reader.readAsDataURL(file.files[0]);
      }
    });
  }
  var desc = document.getElementById("description");
  var counter = document.getElementById("char-count");
  if (desc && counter) {
    desc.addEventListener("input", function () {
      counter.textContent = desc.value.length + " / 600 characters";
    });
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var roll = document.getElementById("roll").value.trim().toUpperCase();
    var note = document.getElementById("form-message");
    if (!/^FA-2023-BSCS-\d{3}$/.test(roll)) {
      note.className = "message show error";
      note.textContent = "Please write roll number in this format: FA-2023-BSCS-278";
      return;
    }
    var all = getTickets();
    var data = {
      title: document.getElementById("title").value.trim(),
      student: document.getElementById("student").value.trim(),
      roll: roll,
      email: document.getElementById("email").value.trim(),
      category: document.getElementById("category").value,
      priority: document.getElementById("priority").value,
      department: document.getElementById("department").value,
      location: document.getElementById("location").value.trim(),
      due: document.getElementById("due").value,
      description: document.getElementById("description").value.trim()
    };
    if (editId) {
      all = all.map(function (t) {
        if (t.id === editId) {
          Object.assign(t, data);
          t.comments.push({ by: "Student", text: "Ticket details were updated.", date: new Date().toISOString().slice(0, 10) });
        }
        return t;
      });
      saveTickets(all);
      window.location.href = "ticket.html?id=" + editId;
    } else {
      data.id = nextTicketId(all);
      data.status = "Open";
      data.created = new Date().toISOString().slice(0, 10);
      data.comments = [{ by: "System", text: "Ticket created and assigned to " + data.department + ".", date: data.created }];
      all.unshift(data);
      saveTickets(all);
      window.location.href = "ticket.html?id=" + data.id;
    }
  });
}

function renderTicketDetail() {
  var box = document.getElementById("ticket-detail");
  if (!box) return;
  var id = new URLSearchParams(window.location.search).get("id");
  var tickets = getTickets();
  var ticket = tickets.find(function (t) { return t.id === id; }) || tickets[0];
  if (!ticket) {
    box.innerHTML = "<p class=\"empty-note\">No ticket found.</p>";
    return;
  }
  document.getElementById("detail-title").textContent = ticket.id + " - " + ticket.title;
  box.innerHTML =
    "<dl>" +
    "<dt>Student</dt><dd>" + ticket.student + "</dd>" +
    "<dt>Roll Number</dt><dd>" + ticket.roll + "</dd>" +
    "<dt>Email</dt><dd>" + ticket.email + "</dd>" +
    "<dt>Category</dt><dd>" + ticket.category + "</dd>" +
    "<dt>Priority</dt><dd>" + badge(ticket.priority, ticket.priority.toLowerCase()) + "</dd>" +
    "<dt>Status</dt><dd>" + badge(ticket.status, statusClass(ticket.status)) + "</dd>" +
    "<dt>Department</dt><dd>" + ticket.department + "</dd>" +
    "<dt>Location</dt><dd>" + ticket.location + "</dd>" +
    "<dt>Created</dt><dd>" + ticket.created + "</dd>" +
    "<dt>Due Date</dt><dd>" + ticket.due + "</dd>" +
    "</dl><h3>Description</h3><p>" + ticket.description + "</p>";
  var statusSelect = document.getElementById("detail-status");
  if (statusSelect) statusSelect.value = ticket.status;
  var editLink = document.getElementById("edit-ticket");
  if (editLink) editLink.href = "new-ticket.html?edit=" + ticket.id;
  var timeline = document.getElementById("timeline");
  if (timeline) {
    timeline.innerHTML = ticket.comments.map(function (c) {
      return "<li><strong>" + c.by + "</strong><time>" + c.date + "</time><span>" + c.text + "</span></li>";
    }).join("");
  }
  var statusForm = document.getElementById("status-form");
  if (statusForm) {
    statusForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var all = getTickets();
      all.forEach(function (t) {
        if (t.id === ticket.id) {
          t.status = statusSelect.value;
          t.comments.push({ by: "Support Team", text: "Status changed to " + t.status + ".", date: new Date().toISOString().slice(0, 10) });
        }
      });
      saveTickets(all);
      showToast("Ticket status updated.");
      setTimeout(function () { window.location.reload(); }, 700);
    });
  }
  var commentForm = document.getElementById("comment-form");
  if (commentForm) {
    commentForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = document.getElementById("comment-text").value.trim();
      if (!text) return;
      var all = getTickets();
      all.forEach(function (t) {
        if (t.id === ticket.id) {
          t.comments.push({ by: sessionStorage.getItem(USER_KEY) || "Student", text: text, date: new Date().toISOString().slice(0, 10) });
        }
      });
      saveTickets(all);
      window.location.reload();
    });
  }
}

function setupAdmin() {
  var exportBtn = document.getElementById("export-csv");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      var rows = [["ID", "Title", "Student", "Roll", "Category", "Priority", "Status", "Department", "Created", "Due"]];
      getTickets().forEach(function (t) {
        rows.push([t.id, t.title, t.student, t.roll, t.category, t.priority, t.status, t.department, t.created, t.due]);
      });
      var csv = rows.map(function (row) {
        return row.map(function (cell) { return "\"" + String(cell).replace(/"/g, "\"\"") + "\""; }).join(",");
      }).join("\n");
      var blob = new Blob([csv], { type: "text/csv" });
      var link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "helpdesk-tickets.csv";
      link.click();
      URL.revokeObjectURL(link.href);
      showToast("CSV file downloaded.");
    });
  }
  var resetBtn = document.getElementById("reset-data");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (confirm("Reset all demo tickets to original data?")) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTickets));
        fillStats(); drawCharts(); recentTickets();
        showToast("Demo data reset successfully.");
      }
    });
  }
  var summary = document.getElementById("department-summary");
  if (summary) {
    var departments = {};
    getTickets().forEach(function (t) {
      departments[t.department] = (departments[t.department] || 0) + 1;
    });
    summary.innerHTML = Object.keys(departments).map(function (name) {
      return "<tr><td>" + name + "</td><td>" + departments[name] + "</td></tr>";
    }).join("");
  }
}

function setupKnowledge() {
  var search = document.getElementById("faq-search");
  if (!search) return;
  search.addEventListener("input", function () {
    var word = search.value.toLowerCase();
    document.querySelectorAll(".faq").forEach(function (item) {
      item.style.display = item.textContent.toLowerCase().indexOf(word) !== -1 ? "block" : "none";
    });
  });
}

function setupLogin() {
  var form = document.getElementById("login-form");
  if (!form) return;
  var show = document.getElementById("show-password");
  var password = document.getElementById("password");
  if (show && password) {
    show.addEventListener("change", function () {
      password.type = show.checked ? "text" : "password";
    });
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("login-name").value.trim();
    var role = document.getElementById("login-role").value;
    sessionStorage.setItem(USER_KEY, name + " (" + role + ")");
    showUser();
    var note = document.getElementById("login-message");
    note.className = "message show success";
    note.textContent = "Demo login successful. Welcome " + name + ". In a real system, POST request checks password on the server.";
    showToast("Login successful.");
  });
}

function setupUrlParser() {
  var form = document.getElementById("url-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = document.getElementById("url-input").value.trim();
    var output = document.getElementById("url-output");
    try {
      var url = new URL(value);
      output.innerHTML = "<table><tbody>" +
        "<tr><th scope=\"row\">Protocol</th><td>" + url.protocol + "</td></tr>" +
        "<tr><th scope=\"row\">Host</th><td>" + url.hostname + "</td></tr>" +
        "<tr><th scope=\"row\">Port</th><td>" + (url.port || "default") + "</td></tr>" +
        "<tr><th scope=\"row\">Path</th><td>" + url.pathname + "</td></tr>" +
        "<tr><th scope=\"row\">Query string</th><td>" + (url.search || "none") + "</td></tr>" +
        "<tr><th scope=\"row\">Fragment</th><td>" + (url.hash || "none") + "</td></tr>" +
        "</tbody></table>";
    } catch (error) {
      output.innerHTML = "<p class=\"empty-note\">Please enter a complete URL starting with https://</p>";
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  applyTheme();
  showUser();
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  fillStats();
  recentTickets();
  drawCharts();
  setupTicketList();
  setupTicketForm();
  renderTicketDetail();
  setupAdmin();
  setupKnowledge();
  setupLogin();
  setupUrlParser();
});
