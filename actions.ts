"use server";

export async function submitPassRequest(data: {
  name: string;
  phone: string;
  email: string;
  program: string;
}) {
  try {
    const webhookUrl = "https://srivarshan.app.n8n.cloud/webhook-test/antigravity";

    // Attempt 1: Fetch the test webhook URL
    let response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // Attempt 2: If the test URL returns 404, automatically try the production webhook URL
    if (response.status === 404 && webhookUrl.includes("/webhook-test/")) {
      const productionUrl = webhookUrl.replace("/webhook-test/", "/webhook/");
      console.warn("Test webhook returned 404. Attempting production webhook URL:", productionUrl);

      try {
        const prodResponse = await fetch(productionUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (prodResponse.ok) {
          return { success: true };
        }
      } catch (prodErr) {
        console.error("Production fallback webhook failed:", prodErr);
      }
    }

    if (!response.ok) {
      return {
        success: false,
        error: `Failed to submit request (Status: ${response.status}). In n8n, please ensure: 1) Your workflow is Active, or 2) You clicked 'Listen for test event' inside the Webhook node.`
      };
    }

    return { success: true };
  } catch (err) {
    console.error("Server Action Pass Request error:", err);
    const message = err instanceof Error ? err.message : "Failed to connect to the registration service.";
    return {
      success: false,
      error: message
    };
  }
}
