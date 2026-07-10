// Session 5: Callbacks, Promises, Async/Await
// Session 8: Fetch API, JSON, Error Handling

export async function fetchSampleTasks() {
  try {
    const response = await fetch("./js/data/sample.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Failed to fetch sample tasks:", err);
    return [];
  }
}
