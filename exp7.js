const galleryData = {
    Dreamy: [
        "https://picsum.photos/id/1015/600/400",
        "https://picsum.photos/id/1016/600/400"
    ],
    Ocean: [
        "https://picsum.photos/id/1018/600/400",
        "https://picsum.photos/id/1019/600/400"
    ],
    Urban: [
        "https://picsum.photos/id/1020/600/400",
        "https://picsum.photos/id/1024/600/400"
    ]
};

const folderView = document.getElementById("folderView");
const imageView = document.getElementById("imageView");
const imagesContainer = document.getElementById("imagesContainer");
const folderTitle = document.getElementById("folderTitle");

const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");

let currentImages = [];
let currentIndex = 0;

// Create All Photos array
let allPhotos = [];
for (let folder in galleryData) {
    allPhotos = allPhotos.concat(galleryData[folder]);
}

// Add All Photos folder
galleryData["All Photos"] = allPhotos;

// Load Folders
function loadFolders() {
    for (let folder in galleryData) {
        const card = document.createElement("div");
        card.className = "folder-card";
        card.innerHTML = `
            📁 <br>
            ${folder}
            <p>${galleryData[folder].length}</p>
        `;
        card.onclick = () => openFolder(folder);
        folderView.appendChild(card);
    }
}

function openFolder(folder) {
    folderView.style.display = "none";
    imageView.classList.remove("hidden");

    folderTitle.innerText = folder;
    imagesContainer.innerHTML = "";

    currentImages = galleryData[folder];

    currentImages.forEach((src, index) => {
        const img = document.createElement("img");
        img.src = src;
        img.onclick = () => openPreview(index);
        imagesContainer.appendChild(img);
    });
}

function goBack() {
    imageView.classList.add("hidden");
    folderView.style.display = "grid";
}

function openPreview(index) {
    currentIndex = index;
    previewImage.src = currentImages[index];
    previewModal.classList.remove("hidden");
}

function closePreview() {
    previewModal.classList.add("hidden");
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    previewImage.src = currentImages[currentIndex];
}

function prevImage() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    previewImage.src = currentImages[currentIndex];
}

loadFolders();
