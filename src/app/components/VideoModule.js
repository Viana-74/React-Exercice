export default function VideoModule() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>!!Joe Morello!!</h1>

      <video width="600" controls>
        <source src="/video.mp4" type="video/mp4" />
        Seu navegador não suporta vídeo.
      </video>

      <h2> Joe performs the solo from the classic "Take 5" jazz piece </h2>
      <br></br>
      <h2> fonte:{" "} <a href="https://www.youtube.com/watch?v=9tTyTc6FjjU" target="_blank" rel="noopener noreferrer">
    Clique Aqui! </a> </h2>
    </div>
  );
}