console.log("Test");

const sliderH = document.querySelector("#slider-h");
const sliderS = document.querySelector("#slider-s");
const sliderL = document.querySelector("#slider-l");


const valueH = document.querySelector("#value-h");
const valueS = document.querySelector("#value-s");
const valueL = document.querySelector("#value-l");

const cBox = document.querySelector("#c-box");

const rgbaData = document.querySelector("#rgba-data");

function update() {
  const h = Number(sliderH.value);
  const s = Number(sliderS.value);
  const l = Number(sliderL.value);


  valueH.textContent = h;
  valueS.textContent = s;
  valueL.textContent = l;

  rgbaData.textContent = `hsl(${h}, ${s}%, ${l}%)`;
  cBox.style.backgroundColor = `hsl(${h}, ${s}%, ${l}%)`;
}

[sliderH, sliderS, sliderL].forEach((s) =>
  s.addEventListener("input", update),
);

update();