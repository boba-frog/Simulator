console.log("Boss fight loaded!");

let bossHP = 1000;
let bossMaxHP = 1000;

/* Create boss UI */
const bossUI = document.createElement("div");
bossUI.id = "bossUI";
bossUI.innerHTML = `
  <div style="
    position: fixed;
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    width: 400px;
    background: black;
    color: red;
    border: 3px solid red;
    padding: 15px;
    font-family: Arial;
    z-index: 99999;
    text-align: center;
  ">
    <h2>SKELEDAN</h2>
    <p id="bossHPText">HP: 1000 / 1000</p>
    <button onclick="attackBoss()">ATTACK</button>
  </div>
`;

document.body.appendChild(bossUI);

/* Boss attack function */
window.attackBoss = function () {
  let damage = Math.floor(Math.random() * 20) + 5;

  bossHP -= damage;

  document.getElementById("bossHPText").innerText =
    "HP: " + bossHP + " / " + bossMaxHP;

  if (bossHP <= 0) {
    winBossFight();
  }
};

function winBossFight() {
  document.getElementById("bossUI").remove();

  alert("YOU DEFEATED SKELEDAN");

  // reward
  if (window.dans !== undefined) {
    window.dans += 500;
  }
}