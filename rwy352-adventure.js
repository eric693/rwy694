/* RWY354 — replace ONLY the Adventure Life landing page. All other frontend routes/features remain untouched. */
(function(){
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function statValue(obj,key,fallback=0){const n=Number(obj&&obj[key]);return Number.isFinite(n)?n:fallback;}
  R.adventure=function(){
    const energy=Math.max(0,Math.min(30,statValue(A6,'energy',30)));
    const coins=statValue(A6,'coins',0);
    const gems=statValue(A6,'gems',0);
    const modules=[
      ['explore','01','EXPLORE','冒險地圖','10 張探索地圖｜採集・釣魚・挖礦・伐木・狩獵','🧭','探索消耗體力'],
      ['farm','02','LIFE','生活園區','10 種生活設備｜種植・養殖・生產・收成','🌿','管理生活設施'],
      ['craft','03','CRAFT','製作工坊','材料加工｜家具製作｜料理｜熟練度與成功率','🛠️','製作與加工'],
      ['town','04','TOWN','城鎮','聘僱中心｜銀行・交易・國稅局與城鎮服務','🏘️','進入城鎮服務']
    ];
    const cards=modules.map(x=>`<button type="button" class="r354-card" data-route="${x[0]}">
      <div class="r354-cardtop"><span class="r354-no">${x[1]}</span><small>${x[2]}</small></div>
      <span class="r354-icon" aria-hidden="true">${x[5]}</span>
      <h2>${esc(x[3])}</h2><p>${esc(x[4])}</p>
      <div class="r354-enter"><span>${esc(x[6])}</span><b>進入 ↗</b></div>
    </button>`).join('');
    return `<section class="page r354">
      <section class="r354-hero">
        <div class="r354-kicker">RWY® · ADVENTURE LIFE</div>
        <div class="r354-herorow"><div><h1>冒險生活</h1><p>探索、生活、製作與城鎮，四個區域重新整理成乾淨的 APP 入口。</p></div><span class="r354-spark">✦</span></div>
        <div class="r354-status">
          <div><small>體力</small><b>⚡ ${energy}<i>/30</i></b></div>
          <div><small>星幣</small><b>✦ ${coins.toLocaleString('zh-TW')}</b></div>
          <div><small>寶石</small><b>◇ ${gems.toLocaleString('zh-TW')}</b></div>
        </div>
        <div class="r354-energy"><span style="width:${energy/30*100}%"></span></div>
        <small class="r354-note">體力每小時恢復 1 點｜上限 30｜聘僱角色工作不消耗玩家體力</small>
      </section>
      <section class="r354-main"><div class="r354-sectionhead"><div><small>SELECT AREA</small><h2>選擇區域</h2></div><span>04 AREAS</span></div><div class="r354-grid">${cards}</div></section>
      <section class="r354-shortcuts"><div class="r354-sectionhead"><div><small>QUICK ACCESS</small><h2>快速查看</h2></div></div><div class="r354-pills">
        <button data-route="bag">🎒 背包</button><button data-route="warehouse">📦 倉庫</button><button data-route="atlas">📖 圖鑑</button><button data-route="quests">✦ 任務</button><button data-route="pets">🐾 寵物</button><button data-route="house">⌂ 小屋</button>
      </div></section>
    </section>`;
  };
})();
