const project = {
  youtubeId: "pmJya-8U5W4",
  members: [
    {
      name: "Lê Nhật Anh",
      initials: "NA",
      mssv: "26127020",
      role: "Nhóm trưởng · Điều phối & Kịch bản",
      isLead: true,
      summary: "Điều phối tiến độ, lập hợp đồng & biên bản họp, hoàn thiện Mindmap, chốt kịch bản video và tổng hợp báo cáo cuối kỳ."
    },
    {
      name: "Đào Ngọc Quỳnh Anh",
      initials: "QA",
      mssv: "26127014",
      role: "Thiết kế 3D · Kế hoạch & Gantt",
      isLead: false,
      summary: "Nghiên cứu cấu trúc prototype, dựng mô hình 3D HCM-AquaCleaner, thiết kế biểu đồ Gantt, tổ chức Drive và thuyết trình."
    },
    {
      name: "Lê Tiến Anh",
      initials: "TA",
      mssv: "26127021",
      role: "Kỹ thuật · Website & Dựng phim",
      isLead: false,
      summary: "Trực quan hóa ý tưởng kỹ thuật, xây dựng và vận hành website nhóm, ghép cảnh animation và hậu kỳ video trình diễn."
    },
    {
      name: "Lê Trần Tấn Lộc",
      initials: "TL",
      mssv: "26127258",
      role: "Nghiên cứu thực trạng & Âm thanh",
      isLead: false,
      summary: "Khảo sát dữ liệu rác thải kênh rạch TP.HCM, tổng hợp góp ý giảng viên, chuẩn bị hình ảnh, xử lý âm thanh và định dạng báo cáo."
    },
    {
      name: "Nguyễn Doãn Phúc",
      initials: "DP",
      mssv: "26127268",
      role: "Quy trình vận hành & Truyền thông",
      isLead: false,
      summary: "Xây dựng kịch bản vận hành, nội dung tuyên truyền, tài nguyên media, biên tập phụ đề video và chuẩn bị nội dung Poster A0."
    }
  ]
};

// 1. Render thành viên nhóm
const teamContainer = document.querySelector("#team");
if (teamContainer) {
  for (const member of project.members) {
    const card = document.createElement("article");
    card.className = "member-card";
    card.innerHTML = `
      <div class="member-top">
        <span class="member-avatar" aria-hidden="true">${member.initials}</span>
        <div>
          <h3>${member.name}</h3>
          <span class="member-id">MSSV: ${member.mssv}</span>
        </div>
      </div>
      <span class="member-role${member.isLead ? " is-lead" : ""}">${member.role}</span>
      <p class="member-desc">${member.summary}</p>
    `;
    teamContainer.append(card);
  }
}

// 2. Điều khiển mô hình 3D (model-viewer)
const robot = document.querySelector("#robot");
const modelState = document.querySelector("#model-state");
const resetBtn = document.querySelector("#reset");
const rotateBtn = document.querySelector("#toggle-rotate");
const presetBtns = [...document.querySelectorAll(".view-preset")];

function enableViewerControls(enabled) {
  if (resetBtn) resetBtn.disabled = !enabled;
  if (rotateBtn) rotateBtn.disabled = !enabled;
  presetBtns.forEach((btn) => { btn.disabled = !enabled; });
}

if (robot) {
  const onModelLoad = () => {
    if (modelState) modelState.hidden = true;
    enableViewerControls(true);
  };

  robot.addEventListener("load", onModelLoad);
  if (robot.loaded) onModelLoad();

  robot.addEventListener("error", () => {
    if (modelState) {
      modelState.hidden = false;
      modelState.textContent = "Không tải được mô hình 3D — hiển thị ảnh phối cảnh.";
    }
    enableViewerControls(false);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      robot.cameraOrbit = btn.dataset.orbit;
      robot.cameraTarget = "auto auto auto";
      robot.fieldOfView = "auto";
      presetBtns.forEach((item) => item.setAttribute("aria-pressed", String(item === btn)));
    });
  });

  if (rotateBtn) {
    rotateBtn.addEventListener("click", () => {
      const nextState = rotateBtn.getAttribute("aria-pressed") !== "true";
      rotateBtn.setAttribute("aria-pressed", String(nextState));
      if (nextState) {
        robot.setAttribute("auto-rotate", "");
      } else {
        robot.removeAttribute("auto-rotate");
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      robot.cameraOrbit = "35deg 68deg auto";
      robot.cameraTarget = "auto auto auto";
      robot.fieldOfView = "auto";
      robot.removeAttribute("auto-rotate");
      if (rotateBtn) rotateBtn.setAttribute("aria-pressed", "false");
      presetBtns.forEach((item, idx) => item.setAttribute("aria-pressed", String(idx === 0)));
      if (typeof robot.jumpCameraToGoal === "function") {
        robot.jumpCameraToGoal();
      }
    });
  }
}

// 3. Mô phỏng vận hành 5 bước + chế độ tự chạy
const operationSteps = [
  {
    title: "Điều hướng từ trạm bờ",
    detail: "Người vận hành kiểm soát trực tiếp hướng di chuyển của thiết bị từ trên bờ qua kết nối vô tuyến; hai bánh guồng công tác đẩy thuyền linh hoạt dọc mép kênh.",
    mode: "Điều khiển vô tuyến · Hai bánh guồng nước"
  },
  {
    title: "Tiếp cận góc khuất thiếu sáng",
    detail: "Thiết bị len sâu dưới gầm cầu và sát nhà sàn. Hệ thống camera ánh sáng thường chống nước IP68 kết hợp camera hồng ngoại truyền hình ảnh trực tiếp về bờ.",
    mode: "Camera IP68 · Camera hồng ngoại"
  },
  {
    title: "Thu gom rác nổi lên băng tải",
    detail: "Băng tải phía trước có cấu trúc ngăn gai cuốn chai nhựa, túi nilon và rác sinh hoạt trôi nổi lên khỏi mặt nước, đồng thời để nước dư thoát xuống.",
    mode: "Băng tải ngăn gai · Tách nước tại chỗ"
  },
  {
    title: "Nghiền, nén và lưu trữ trong khoang",
    detail: "Rác từ băng tải được chuyển qua hệ thống nghiền/dao cắt và bộ nén cơ học giúp giảm thể tích, sau đó lưu gọn trong khoang chứa tháo lắp nhanh.",
    mode: "Hệ thống nghiền · Nén cơ học · Khoang tháo nhanh"
  },
  {
    title: "Cảnh báo đầy 90% và về điểm tập kết",
    detail: "Khi cảm biến mức chứa phát hiện dung tích đạt 90%, hệ thống gửi cảnh báo đến người vận hành để chủ động đưa thiết bị về bờ thay khoang chứa và tiếp tục công việc.",
    mode: "Cảm biến mức chứa IoT · Ngưỡng 90%"
  }
];

const workflow = document.querySelector("#workflow");
if (workflow) {
  const stepButtons = [...workflow.querySelectorAll("[data-step]")];
  const scene = workflow.querySelector(".canal-scene");
  const prevBtn = workflow.querySelector("#step-prev");
  const nextBtn = workflow.querySelector("#step-next");
  const autoBtn = workflow.querySelector("#step-auto");
  let activeStep = 0;
  let autoTimer = null;

  function showOperation(index) {
    const step = operationSteps[index];
    if (!step) return;
    activeStep = index;
    scene.dataset.stage = String(index + 1);
    stepButtons.forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === index));
    });
    workflow.querySelector("#step-count").textContent = `BƯỚC ${index + 1} / ${operationSteps.length}`;
    workflow.querySelector("#step-title").textContent = step.title;
    workflow.querySelector("#step-detail").textContent = step.detail;
    workflow.querySelector("#step-mode").textContent = step.mode;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === operationSteps.length - 1;
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (autoBtn) {
      autoBtn.setAttribute("aria-pressed", "false");
      autoBtn.textContent = "Tự chạy";
    }
  }

  stepButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      stopAutoPlay();
      showOperation(index);
    });
  });

  prevBtn.addEventListener("click", () => {
    stopAutoPlay();
    showOperation(activeStep - 1);
  });

  nextBtn.addEventListener("click", () => {
    stopAutoPlay();
    showOperation(activeStep + 1);
  });

  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      if (autoTimer) {
        stopAutoPlay();
      } else {
        autoBtn.setAttribute("aria-pressed", "true");
        autoBtn.textContent = "Dừng tự chạy";
        autoTimer = setInterval(() => {
          const nextIndex = (activeStep + 1) % operationSteps.length;
          showOperation(nextIndex);
        }, 3200);
      }
    });
  }
}

// 4. Hiệu ứng chuyển động 5 hệ thống
for (const button of document.querySelectorAll(".part-play")) {
  const card = button.closest(".part-card");
  let stopMotion;
  button.addEventListener("click", () => {
    clearTimeout(stopMotion);
    card.classList.remove("is-playing");
    void card.offsetWidth;
    card.classList.add("is-playing");
    stopMotion = setTimeout(() => card.classList.remove("is-playing"), 2400);
  });
}

// 5. Chọn phân đoạn Video YouTube
const ytIframe = document.querySelector("#yt-iframe");
const chapterBtns = [...document.querySelectorAll("#video-chapters button")];
if (ytIframe && chapterBtns.length) {
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const startSec = Number(btn.dataset.start) || 0;
      ytIframe.src = `https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&start=${startSec}&autoplay=1`;
      chapterBtns.forEach((item) => item.setAttribute("aria-pressed", String(item === btn)));
    });
  });
}

// 6. Tabs Tiến độ / Minh chứng / Biên bản
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("aria-controls");
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    panels.forEach((p) => { p.hidden = p.id !== targetId; });
  });
});

// 7. Lightbox phóng to ảnh minh chứng
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".evidence-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = trigger.dataset.full;
    lightboxImg.alt = trigger.dataset.caption || "";
    lightboxCaption.textContent = trigger.dataset.caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});

// 8. Đánh dấu mục điều hướng đang xem (Scroll Spy)
const navLinks = [...document.querySelectorAll(".primary-nav a")];
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const activeHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
          });
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );
  trackedSections.forEach((section) => observer.observe(section));
}
