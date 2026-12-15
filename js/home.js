const currentlyListening = {
  url: "https://www.youtube.com/watch?v=VUvm3Ev4r5M",
};

const listeningLink = document.getElementById("listening-link");
if (listeningLink) {
  listeningLink.href = currentlyListening.url;
  if (currentlyListening.title) {
    listeningLink.title = currentlyListening.title;
    const img = listeningLink.querySelector("img");
    if (img) img.alt = currentlyListening.title;
  }
}

const totalReleases = "010";
const releaseCount = document.getElementById("release-count");
if (releaseCount) releaseCount.textContent = totalReleases;