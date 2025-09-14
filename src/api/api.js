const API_BASE = "http://localhost:5000/api"; // change to your backend URL

// -------------------- Image Prediction --------------------
export async function uploadImage(imageFile) {
  try {
    const formData = new FormData();
    formData.append("file", imageFile);

    const res = await fetch(`${API_BASE}/predict`, {
      method: "POST",
      body: formData,
    });

    return res.json();
  } catch (err) {
    console.error("Upload error:", err);
    return { success: false, error: err.message };
  }
}

// -------------------- User Prediction History --------------------
export async function getHistory(userId) {
  try {
    const res = await fetch(`${API_BASE}/history/${userId}`);
    return res.json();
  } catch (err) {
    console.error("Get history error:", err);
    return { success: false, error: err.message };
  }
}

// -------------------- Submit Feedback --------------------
export async function submitFeedback(data) {
  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    return res.json();
  } catch (err) {
    console.error("Feedback error:", err);
    return { success: false, error: err.message };
  }
}

// -------------------- Login User --------------------
export async function loginUser({ email, password, role }) {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    return await res.json(); // { success: true, role } or { success: false }
  } catch (err) {
    console.error("Login error:", err);
    return { success: false, error: err.message };
  }
}

// -------------------- Signup User --------------------
export async function signupUser(data) {
  try {
    const res = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    return await res.json(); // { success: true } or { success: false }
  } catch (err) {
    console.error("Signup error:", err);
    return { success: false, error: err.message };
  }
}
