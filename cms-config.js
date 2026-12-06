/* RWY® 動態 CMS 設定 V2：Admin PWA 可透過同網域儲存草稿、預覽與發布。 */
(function(){
  const defaults={columns:3,shortcuts:[
    {id:'home-characters',route:'characters',icon:'characters',title:'角色名錄',subtitle:'',order:10,enabled:true},
    {id:'home-events',route:'events',icon:'events',title:'活動中心',subtitle:'',order:20,enabled:true},
    {id:'home-adventure',route:'adventure',icon:'adventure',title:'冒險生活',subtitle:'',order:30,enabled:true},
    {id:'home-shop',route:'shop',icon:'shop',title:'官方商城',subtitle:'',order:40,enabled:true},
    {id:'home-playercenter',route:'playercenter',icon:'playercenter',title:'我的星光',subtitle:'',order:50,enabled:true},
    {id:'home-announcements',route:'announcements',icon:'announcements',title:'公告中心',subtitle:'',order:60,enabled:true}
  ]};
  const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
  const preview=new URLSearchParams(location.search).get('cmsPreview')==='1';
  const source=(preview&&read('rwy_cms_draft_home'))||read('rwy_cms_published_home')||defaults;
  window.RWY_CMS=window.RWY_CMS||{}; window.RWY_CMS.home=source;
})();
