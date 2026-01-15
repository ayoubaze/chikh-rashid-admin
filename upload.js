import {
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// حماية الصفحة
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    loadFiles();
  }
});

// رفع PDF
window.uploadPDF = async function () {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const file = document.getElementById("pdfFile").files[0];

  if (!title || !file) {
    alert("العنوان والملف إجباريان");
    return;
  }

  document.getElementById("status").innerText = "جاري الرفع...";

  const storageRef = ref(storage, `pdfs/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  const url = await getDownloadURL(storageRef);

  await addDoc(collection(db, "lessons"), {
    title,
    description,
    pdfUrl: url,
    createdAt: serverTimestamp(),
    visible: true
  });

  document.getElementById("status").innerText = "تم النشر ✅";
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("pdfFile").value = "";

  loadFiles();
};

// عرض الملفات
async function loadFiles() {
  const table = document.getElementById("filesTable");
  table.innerHTML = "";

  const snapshot = await getDocs(collection(db, "lessons"));
  snapshot.forEach(docSnap => {
    const d = docSnap.data();
    table.innerHTML += `
      <tr>
        <td>${d.title}</td>
        <td>${d.description || ""}</td>
        <td><a href="${d.pdfUrl}" target="_blank">عرض</a></td>
        <td><button onclick="deleteFile('${docSnap.id}')">حذف</button></td>
      </tr>
    `;
  });
}

// حذف
window.deleteFile = async function (id) {
  if (!confirm("هل أنت متأكد من الحذف؟")) return;
  await deleteDoc(doc(db, "lessons", id));
  loadFiles();
};
