const CONTACT_FORM_ENDPOINT = "PASTE_CONTACT_SHEET_WEBAPP_URL_HERE";
const ORDER_FORM_ENDPOINT = "PASTE_ORDER_SHEET_WEBAPP_URL_HERE";

function submitToSheet(form, endpoint, payloadBuilder) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = payloadBuilder(new FormData(form));

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed");
      alert("Submitted successfully ✅");
      form.reset();
    } catch (error) {
      alert("Submission failed. Add your Google Apps Script endpoint URLs in script.js");
      console.error(error);
    }
  });
}

submitToSheet(document.getElementById("contact-form"), CONTACT_FORM_ENDPOINT, (data) => ({
  timestamp: new Date().toISOString(),
  name: data.get("name"),
  email: data.get("email"),
  message: data.get("message"),
}));

submitToSheet(document.getElementById("order-form-sheet"), ORDER_FORM_ENDPOINT, (data) => ({
  timestamp: new Date().toISOString(),
  student_name: data.get("student_name"),
  subjects: data.getAll("subject").join(", "),
  contact: data.get("contact"),
}));
