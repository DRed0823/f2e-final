const firebaseUrl = "https://arcade-hub-528ed-default-rtdb.asia-southeast1.firebasedatabase.app/news.json"

const container = document.getElementById("newsContainer");
const modal = document.getElementById("newsModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");

async function loadNews() {
    if (!container) return;

    try {
        const response = await fetch(firebaseUrl);
        const data = await response.json();

        if (!data) {
            container.innerHTML = "<p>目前沒有最新公告。</p>";
            return;
        }

        const newsList = Object.values(data).filter(item => item !== null);
        renderNews(newsList);
    } catch (error) {
        console.error("讀取公告失敗：", error);
        container.innerHTML = "<p>公告載入失敗，請檢查網路連線。</p>";
    }
}

function renderNews(list) {
    if (!container) return;
    container.innerHTML = "";

    list.forEach((item) => {
        container.innerHTML += `
            <div class="news">
                <img src="${item.image}" alt="公告封面" class="newsCover">
                <h2 class="newsTitle">${item.title}</h2>
                <button class="newsBtn" data-title="${item.title}" data-content="${item.content}">
                    查看詳情
                </button>
            </div>
        `;
    });

    document.querySelectorAll(".newsBtn").forEach((btn) => {
        btn.addEventListener("click", () => {
            modalTitle.textContent = btn.dataset.title;
            modalContent.textContent = btn.dataset.content;
            modal.classList.add("open");
        });
    });
}

loadNews();

document.getElementById("closeModal")?.addEventListener("click", () => {
    modal.classList.remove("open");
});

modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});