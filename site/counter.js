const VISITOR_COUNT_KEY = "visitor-count";
const VISITOR_COUNT_API = "https://alexresumefunc2026.azurewebsites.net/api/visitor_counter";

function updateVisitorCount(value) {
  document.getElementById("visitor-count").textContent = value;
}

async function getVisitorCount() {
  const cachedCount = sessionStorage.getItem(VISITOR_COUNT_KEY);

  if (cachedCount) {
    updateVisitorCount(cachedCount);
    return;
  }

  try {
    const response = await fetch(VISITOR_COUNT_API, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Visitor count request failed with ${response.status}`);
    }

    const count = (await response.text()).trim();
    sessionStorage.setItem(VISITOR_COUNT_KEY, count);
    updateVisitorCount(count);
  } catch (error) {
    console.error("Error loading visitor count:", error);
    updateVisitorCount("Unavailable");
  }
}

getVisitorCount();
