export async function POST(req) {
  const formData = await req.formData();

  const json = formData.get("json");
  const file = formData.get("file");

  const n8nForm = new FormData();
  n8nForm.append("json", json);
  if (file) n8nForm.append("file", file);

  const res = await fetch(
    "https://your-n8n-instance/webhook/your-endpoint",
    {
      method: "POST",
      body: n8nForm,
    }
  );

  const data = await res.json();

  return Response.json(data);
}