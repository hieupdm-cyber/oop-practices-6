const englishWords = [
  "apple",
  "book",
  "school",
  "teacher",
  "student",
  "computer",
  "house",
  "family",
  "friend",
  "water",
  "food",
  "car",
  "phone",
  "table",
  "chair",
  "window",
  "door",
  "beautiful",
  "happy",
  "knowledge"
];

const vietnameseWords = [
  "quả táo",
  "quyển sách",
  "trường học",
  "giáo viên",
  "học sinh",
  "máy tính",
  "ngôi nhà",
  "gia đình",
  "bạn bè",
  "nước",
  "thức ăn",
  "ô tô",
  "điện thoại",
  "cái bàn",
  "cái ghế",
  "cửa sổ",
  "cửa ra vào",
  "xinh đẹp",
  "vui vẻ",
  "kiến thức"
];

document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault()
    const input = document.getElementById("input").value;
    const result = document.getElementById("result");
    result.textContent = validAndSearch(input);
    document.getElementById("input").value = "";
})

function validAndSearch(input) {
  if (typeof input !== "string") return null;

  const normalized = input.normalize("NFC").trim();
  if (!normalized) return null;

  const isVietnamese = /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừựửữỳýỵỷỹ]/i;
  const isEnglish = /^[a-z\s.,!?'"()-]+$/i;

  if (isVietnamese.test(normalized)) return searchVietnamese(normalized);
  if (isEnglish.test(normalized)) return searchEnglish(normalized);

  return "Not found";
}

function searchEnglish(input) {
    let result = "";

    const searchIndex = englishWords.indexOf(input);

    result = search(vietnameseWords, searchIndex);
    
    return result;
}

function searchVietnamese(input) {
    let result = "";

    const searchIndex = vietnameseWords.indexOf(input);

    result = search(englishWords, searchIndex);
    
    return result;
}

function search(array, index) {
    if (index < 0 || index >= array.length) {
    return document.getElementById("result").textContent = "Not Found"; 
    }
    return array[index];
}

