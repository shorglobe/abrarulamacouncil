// ============================
// AUC WEBSITE - JAVASCRIPT
// ============================

// 1. FOOTER YEAR
const footerYear = document.getElementById("footerYear");
if (footerYear) footerYear.textContent = new Date().getFullYear();


// 2. MEMBER SEARCH (only runs if a search box exists in the HTML)
const memberSearch = document.getElementById("memberSearch");
if (memberSearch) {
    memberSearch.addEventListener("input", function () {
        const value = memberSearch.value.toLowerCase();
        document.querySelectorAll(".directory-card").forEach(function (card) {
            const name = card.querySelector("h5").textContent.toLowerCase();
            const box = card.closest(".col-6") || card;
            box.style.display = name.includes(value) ? "" : "none";
        });
    });
}


// ============================
// 3. MEMBER PROFILE DATA
// Replace the placeholder values (age, degree, email, phone, bio)
// with the real details of each member.
// ============================

const DEFAULT_IMG = "images/Kerala Scholar with Ornate Book.png";

function member(name, role, image, address, email, phone, age, degree, bio) {
    return {
        name: name,
        role: role,
        image: image || DEFAULT_IMG,
        address: address + ", Kerala, India",
        email: email,
        phone: phone,
        age: age || "--",
        degree: degree || "Al Abrari",
        bio: bio || ""
    };
}

const members = {
    member1:  member("Ibrahim Al Abrari MFB",   "President",         "images/ibrahim.jpeg",      "Eranakulam",     "ibrahim@example.com",     "+91 98765 00001", "45", "Al Abrari, M.F.B", "President of Abrari Ulama Council, dedicated to Islamic education and community service."),
    member2:  member("Abdul Khadir Al Abrari",  "General Secretary", "images/AbdulKhadir.jpeg",  "Pathanamthitta", "khadir@example.com",      "+91 98765 00002", "42", "Al Abrari",        "General Secretary of AUC, coordinating activities and strengthening connections among members."),
    member3:  member("Thaqiyudheen Al Abrari",  "Treasurer",         "images/takku.jpeg", "Alappuzha",      "thaqiyudheen@example.com","+91 98765 00003", "40", "Al Abrari",        "Treasurer of AUC, managing organizational resources with responsibility."),
    member4:  member("Aliyar Al Abrari",        "Committee Member",  "images/aliyar.jpeg", "Idukki",         "aliyar@example.com",  "+91 98765 00004"),
    member5:  member("M.Shareef Al Abrari",     "Committee Member",  "images/shareef.jpeg", "Kottayam",       "shareef@example.com", "+91 98765 00005"),
    member6:  member("Ashraf Al Abrari",        "Committee Member",  "images/ashraf.jpeg", "Eranakulam",     "ashraf@example.com",  "+91 98765 00006"),
    member7:  member("Buqari Al Abrari",        "Committee Member",  "images/buqari.jpeg", "Trivandrum",     "buqari@example.com",  "+91 98765 00007"),
    member8:  member("Muneeer Al Abrari",       "Committee Member",  "images/muneer.jpeg", "Alappuzha",      "muneer@example.com",  "+91 98765 00008"),
    member9:  member("Twaha Al Abrari",         "Committee Member",  "images/twaha.jpeg", "Kollam",         "twaha@example.com",   "+91 98765 00009"),
    member10: member("Ajmal Al Abrari",         "Committee Member",  "images/ajmal1.jpeg", "Trissur",        "ajmal@example.com",   "+91 98765 00010"),
    member11: member("Haris Al Abrari",         "Committee Member",  "images/haris.jpeg", "Alappuzha",      "haris@example.com",   "+91 98765 00011"),
    member12: member("Shafi Shahid Al Abrari",  "Committee Member",  "images/shafishahid.jpeg", "Kottayam",       "shafi@example.com",   "+91 98765 00012"),
    member13: member("Mubarak Al Abrari",       "Committee Member",  "images/mubarak.jpeg", "Eranakulam",     "mubarak@example.com", "+91 98765 00013"),
    member14: member("Unais Al Abrari",         "Committee Member",  "images/unais.jpeg", "Trivandrum",     "unais@example.com",   "+91 98765 00014"),
    member15: member("Ashiq Al Abrari",         "Committee Member",  "images/ashiq.jpeg", "Kollam", "ashiq@example.com", "+91 98765 00015"),
    member16: member("Badusha Al Abrari",       "Committee Member",  "images/badusha.jpeg", "Idukki",         "badusha@example.com", "+91 98765 00016"),
    member17: member("Anvar Al Abrari",         "Committee Member",  "images/Anvar.jpeg", "Pathanamthitta", "anvar@example.com",   "+91 98765 00017"),
    member18: member("Ajsal Al Abrari",         "Committee Member",  "images/ajsal.jpeg", "Kannur",         "ajsal@example.com",   "+91 98765 00018")
};


// ============================
// 4. OPEN MEMBER PROFILE POPUP
// ============================

function openProfile(memberId) {

    const m = members[memberId];
    if (!m) return;

    document.getElementById("profileName").textContent = m.name;
    document.getElementById("profileRole").textContent = m.role;
    document.getElementById("profileImage").src = m.image;
    document.getElementById("profileImage").alt = m.name;
    document.getElementById("profileAge").textContent = m.age;
    document.getElementById("profileDegree").textContent = m.degree;
    document.getElementById("profileAddress").textContent = m.address;

    const emailLink = document.getElementById("profileEmail");
    emailLink.textContent = m.email;
    emailLink.href = "mailto:" + m.email;

    const phoneLink = document.getElementById("profilePhone");
    phoneLink.textContent = m.phone;
    phoneLink.href = "tel:" + m.phone.replace(/\s+/g, "");

    document.getElementById("profileBio").textContent =
        m.bio || (m.name + " is a member of Abrari Ulama Council (AUC).");

    bootstrap.Modal.getOrCreateInstance(document.getElementById("memberProfileModal")).show();
}


// ============================
// 5. CONTACT FORM
// ============================

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const email = document.getElementById("contactEmail").value;
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value;

        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Thank you, " + name + "! Your message has been received.");
        contactForm.reset();
    });
}


// ============================
// 6. GALLERY IMAGE PREVIEW
// ============================

const galleryModalElement = document.getElementById("galleryModal");
if (galleryModalElement) {
    const galleryModal = bootstrap.Modal.getOrCreateInstance(galleryModalElement);
    const preview = document.getElementById("galleryPreviewImage");

    document.querySelectorAll(".gallery-item img").forEach(function (image) {
        image.addEventListener("click", function () {
            preview.src = image.src;
            preview.alt = image.alt;
            galleryModal.show();
        });
    });
}
 /* ===== NEWS DATA (demo) =====
     Admin adds items here later, or loads them from news.json.
     image is optional: use a photo URL, or leave "" for the pattern. */
  var newsData = [
    { title: "New website coming soon", date: "2026-12-05T09:00:00", tag: "Update", image: "",
      text: "The Abrar Ulama Council website is being prepared. Check back for the launch.", link: "#" },
    { title: "Ulama Portal now open for members", date: "2026-12-04T16:30:00", tag: "Portal", image: "",
      text: "Members can sign in to the Ulama Portal with their AUC Unique ID.", link: "demolog.html" },
    { title: "Monthly scholars meeting announced", date: "2026-12-02T10:00:00", tag: "Event", image: "",
      text: "The council's monthly meeting date and venue will be shared here. Demo news item.", link: "#" },
    { title: "Community programme registration begins", date: "2026-11-28T08:00:00", tag: "Programme", image: "",
      text: "Registration details for upcoming community programmes will appear here. Demo news item.", link: "#" },
    { title: "Important notice from the council office", date: "2026-11-25T12:00:00", tag: "Notice", image: "",
      text: "Official notices from the council office will be posted in this section. Demo news item.", link: "#" }
  ];

  var activeTag = "All";
  var track = document.getElementById("newsTrack");
  var tickerTrack = document.getElementById("tickerTrack");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function timeAgo(d) {
    var t = new Date(d);
    if (isNaN(t)) return d;
    var mins = Math.floor((Date.now() - t) / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + " min ago";
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + " hr ago";
    var days = Math.floor(hrs / 24);
    if (days < 30) return days + (days === 1 ? " day ago" : " days ago");
    return t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function readTime(text) {
    return Math.max(1, Math.round(text.split(/\s+/).length / 200)) + " min read";
  }
  function sorted() {
    return newsData.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
  }

  /* Ticker */
  function renderTicker() {
    var items = sorted();
    var html = "";
    for (var round = 0; round < 2; round++) {
      items.forEach(function (n) {
        html += '<a class="ticker-item" href="' + esc(n.link || "#") + '"' +
                (round ? ' aria-hidden="true" tabindex="-1"' : '') + '>' + esc(n.title) + '</a>';
      });
    }
    tickerTrack.innerHTML = html;
    tickerTrack.style.setProperty("--ticker-duration", (items.length * 9) + "s");
  }

  /* Category chips */
  function renderChips() {
    var tags = ["All"];
    newsData.forEach(function (n) { if (tags.indexOf(n.tag) === -1) tags.push(n.tag); });
    document.getElementById("chips").innerHTML = tags.map(function (t) {
      return '<button type="button" class="chip' + (t === activeTag ? ' active' : '') +
             '" data-tag="' + esc(t) + '" aria-pressed="' + (t === activeTag) + '">' + esc(t) + '</button>';
    }).join("");
  }

  /* Cards */
  function cardHtml(n, hidden) {
    var tagClass = (n.tag || "news").toLowerCase();
    var img = n.image
      ? '<div class="news-img" style="background-image:url(\'' + esc(n.image) + '\')">'
      : '<div class="news-img no-photo"><span class="initial">' + esc(n.title.charAt(0)) + '</span>';
    return '<article class="news-card"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
      img + '<span class="news-tag ' + tagClass + '">' + esc(n.tag || "News") + '</span></div>' +
      '<div class="news-body">' +
        '<div class="news-time"><span>' + timeAgo(n.date) + '</span><span class="sep"></span><span>' + readTime(n.text) + '</span></div>' +
        '<h3>' + esc(n.title) + '</h3>' +
        '<p>' + esc(n.text) + '</p>' +
        '<a href="' + esc(n.link || "#") + '"' + (hidden ? ' tabindex="-1"' : '') + '>Read full story &rarr;</a>' +
      '</div></article>';
  }
  function renderNews() {
    var items = sorted().filter(function (n) { return activeTag === "All" || n.tag === activeTag; });
    if (!items.length) {
      track.innerHTML = '<p class="container empty-note">No news in this category yet.</p>';
      track.style.animation = "none";
      return;
    }
    // Repeat so the loop is seamless, even with few items
    var copies = items.length < 4 ? 2 : 1;
    var set = "";
    for (var i = 0; i < copies; i++) items.forEach(function (n) { set += cardHtml(n, i > 0); });
    var hiddenSet = "";
    for (var j = 0; j < copies; j++) items.forEach(function (n) { hiddenSet += cardHtml(n, true); });
    track.innerHTML = set + hiddenSet;
    track.style.animation = "";
    track.style.setProperty("--duration", (items.length * copies * 9) + "s");
  }

  /* Events */
  document.getElementById("chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    activeTag = b.getAttribute("data-tag");
    renderChips();
    renderNews();
  });
  document.getElementById("pauseBtn").addEventListener("click", function () {
    var paused = track.classList.toggle("paused");
    this.textContent = paused ? "Play" : "Pause";
    this.setAttribute("aria-pressed", paused);
  });

  document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  /* ===== LOAD FROM SERVER LATER =====
     fetch("news.json").then(function (r) { return r.json(); })
       .then(function (data) { newsData = data; init(); });
  */
  function init() { renderTicker(); renderChips(); renderNews(); }
  init();
