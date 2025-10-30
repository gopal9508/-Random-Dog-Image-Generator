let btn = document.querySelector('#btn');
let url = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener('click', async () => {
  try {
    let response = await fetch(url);
    let data = await response.json();
    let imgContainer = document.querySelector('#imgContainer');
    imgContainer.innerHTML = `<img src="${data.message}" alt="Random Dog Image" />`;
  } catch (error) {
    console.error('Error fetching the dog image:', error);
  }
});
