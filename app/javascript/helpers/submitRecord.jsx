async function submitRecord(payload) {
  const token = document.querySelector('meta[name="csrf-token"]').content;
  const url = "/api/submit_record";
  const body = payload;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "X-CSRF-Token": token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("server error");
  }

  const data = await response.json();
  return data;
}

export default submitRecord;
