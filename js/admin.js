const DB_BASE_URL = "https://arcade-hub-528ed-default-rtdb.asia-southeast1.firebasedatabase.app";

const loginSection = document.getElementById("loginSection");
const loginForm = document.getElementById("loginForm");
const adminPanel = document.getElementById("adminPanel");
const pwdInput = document.getElementById("adminPwdInput");
const addNewsForm = document.getElementById("addNewsForm");
const adminNewsList = document.getElementById("adminNewsList");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (pwdInput.value === "湊企鵝" || pwdInput.value === "我是湊企鵝") {
        loginSection.style.display = "none";
        adminPanel.style.display = "block";
        loadAdminNews();
    } else {
        alert("密碼錯誤！");
        pwdInput.value = "";
    }
});

async function loadAdminNews() {
    try {
        const response = await fetch(`${DB_BASE_URL}/news.json`);
        const data = await response.json();
        adminNewsList.innerHTML = "";

        if (!data) {
            adminNewsList.innerHTML = "<p>目前沒有任何公告。</p>";
            return;
        }

        Object.entries(data).forEach(([key, item]) => {
            if (!item) return;

            const card = document.createElement("div");
            card.className = "adminCard";
            card.innerHTML = `
                <label>標題：</label>
                <input type="text" class="adminInput editTitle">
                <label>圖片路徑：</label>
                <input type="text" class="adminInput editImage">
                <label>內文：</label>
                <textarea class="adminInput editContent" rows="2"></textarea>
                <div class="adminActions">
                    <button type="button" class="newsBtn saveBtn">儲存修改</button>
                    <button type="button" class="newsBtn deleteBtn">刪除公告</button>
                </div>
            `;

            card.querySelector(".editTitle").value = item.title;
            card.querySelector(".editImage").value = item.image;
            card.querySelector(".editContent").value = item.content;

            card.querySelector(".saveBtn").addEventListener("click", async () => {
                const updatedData = {
                    title: card.querySelector(".editTitle").value,
                    image: card.querySelector(".editImage").value,
                    content: card.querySelector(".editContent").value
                };

                await fetch(`${DB_BASE_URL}/news/${key}.json`, {
                    method: "PATCH",
                    body: JSON.stringify(updatedData)
                });
                alert("公告已更新！");
            });

            card.querySelector(".deleteBtn").addEventListener("click", async () => {
                if (!confirm(`確定要刪除「${item.title}」嗎？`)) return;

                await fetch(`${DB_BASE_URL}/news/${key}.json`, {
                    method: "DELETE"
                });
                loadAdminNews();
            });

            adminNewsList.appendChild(card);
        });
    } catch (error) {
        console.error("讀取後台資料失敗：", error);
        adminNewsList.innerHTML = "<p>資料載入失敗，請檢查網路連線。</p>";
    }
}

addNewsForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newPost = {
        title: document.getElementById("newTitle").value,
        image: document.getElementById("newImage").value,
        content: document.getElementById("newContent").value
    };

    await fetch(`${DB_BASE_URL}/news.json`, {
        method: "POST",
        body: JSON.stringify(newPost)
    });

    addNewsForm.reset();
    document.getElementById("newImage").value = "../images/hubNews.png";
    alert("新公告已發布！");
    loadAdminNews();
});