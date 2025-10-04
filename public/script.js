const readBtn = document.getElementById("readBtn");
const textInput = document.getElementById("textInput");

readBtn.addEventListener("click", async () => {
  const text = textInput.value.trim();
  if (!text) return alert("Please type some text!");

  const res = await fetch("/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  const audioBlob = await res.blob();
  const audioUrl = URL.createObjectURL(audioBlob);
  const audio = new Audio(audioUrl);
  audio.play();
});
