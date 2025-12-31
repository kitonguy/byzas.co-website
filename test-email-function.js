// Test script for the send-email edge function
const supabaseUrl = "https://oqqtmlmrsqjsyzfpukhu.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xcXRtbG1yc3Fqc3l6ZnB1a2h1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1OTQwNzYsImV4cCI6MjA4MjE3MDA3Nn0.C6lnCwqdSDpif8M9Xl6D2l_BJ7hJXxqozYp29fbmBM0";

const testData = {
  name: "Production Test",
  email: "test@example.com",
  phone: "+90 555 123 4567",
  service: "Airport Transfer",
  message: "This is a PRODUCTION test to verify emails are sent from noreply@mail.byzas.co to info@chauffeurdrive.info"
};

console.log("Testing Edge Function:");
console.log("URL:", `${supabaseUrl}/functions/v1/send-email`);
console.log("Payload:", testData);
console.log("\n");

fetch(`${supabaseUrl}/functions/v1/send-email`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${supabaseAnonKey}`,
  },
  body: JSON.stringify(testData)
})
  .then(async response => {
    console.log("Response Status:", response.status);
    console.log("Response Headers:", Object.fromEntries(response.headers.entries()));

    const text = await response.text();
    console.log("Raw Response:", text);

    try {
      const json = JSON.parse(text);
      console.log("\nParsed Response:", JSON.stringify(json, null, 2));

      if (!response.ok) {
        console.error("\n❌ ERROR:", json.error || "Unknown error");
        if (json.details) {
          console.error("Details:", json.details);
        }
      } else {
        console.log("\n✅ SUCCESS! Email sent.");
      }
    } catch (e) {
      console.error("\n❌ Failed to parse JSON response");
      console.error("Parse error:", e.message);
    }
  })
  .catch(error => {
    console.error("\n❌ Network Error:", error.message);
  });
