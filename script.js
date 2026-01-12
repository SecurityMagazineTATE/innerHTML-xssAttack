// 投稿ボタン実行スクリプト
document.getElementById("btn").onclick = () => {
  const v = document.getElementById("input").value;
  
  // 処理前処理
  document.getElementById("output").innerHTML = v;
  
  // 修正後処理
  //document.getElementById("output").textContent  = v;
  
  console.log(document.cookie);
};
