/* Intermed Internacional · camada de publicação da demonstração.
   Carregada depois do código V5 (index.html) e apenas complementa: perfis de acesso,
   marca de ambiente demonstrativo e menu inferior para todos os perfis.
   Nenhum dado é enviado a servidores. Ver docs/BACKEND.md para a futura integração. */
(function(){
  'use strict';
  var ATHLETE = athleteRole;
  var PROFILES = [
    {key:'participante', label:'Participante', icon:'☺', role:ATHLETE, start:'inicio', desc:'Jogos, festas, ingressos, bar e loja'},
    {key:'atleta', label:'Atleta', icon:'★', role:ATHLETE, start:'perfil-atleta', desc:'Perfil esportivo, conquistas e carteirinha'},
    {key:'faculdade', label:'Representante da faculdade', icon:'▣', role:'Faculdade', start:'fac-dashboard', desc:'Equipes, atletas, recursos e alojamento'},
    {key:'arbitragem', label:'Arbitragem e mesários', icon:'⚑', role:'Arbitragem', start:'arb-dashboard', desc:'Escala, check-in e súmulas'},
    {key:'seguranca', label:'Segurança', icon:'▧', role:'Segurança', start:'seg-dashboard', desc:'Validação de ingressos e alojamento'},
    {key:'gerente', label:'Gerente operacional', icon:'◎', role:'Gerente operacional', start:'op-dashboard', desc:'Supervisão, ocorrências e monitores'},
    {key:'caixa', label:'Caixa do bar', icon:'▤', role:'Caixa do bar', start:'caixa-dashboard', desc:'Vendas e retirada no bar'},
    {key:'bartender', label:'Bartender', icon:'◆', role:'Bartender', start:'bar-dashboard', desc:'Fila de preparo de pedidos'},
    {key:'garcom', label:'Garçom', icon:'➤', role:'Garçom', start:'garcom-dashboard', desc:'Entregas por mesa e área'},
    {key:'loja', label:'Funcionário da loja', icon:'◇', role:'Loja', start:'loja-dashboard', desc:'Pedidos e retiradas da loja'},
    {key:'promoter', label:'Promoter', icon:'✦', role:'Comercial', start:'promoter', desc:'Link, vendas e comissões'},
    {key:'patrocinador', label:'Patrocinador', icon:'✪', role:'Comercial', start:'sponsor-dashboard', desc:'Entregas e materiais da marca'},
    {key:'admin', label:'Administrador geral', icon:'⚙', role:'Administrador', start:'admin', desc:'Acesso integral a todas as operações'}
  ];
  var BOTTOM = {
    'Faculdade':[['⌂','Painel','fac-dashboard'],['▦','Equipes','fac-equipes'],['☺','Atletas','fac-atletas'],['⌂','Alojamento','fac-alojamento']],
    'Arbitragem':[['⌂','Painel','arb-dashboard'],['▤','Escala','arb-escala'],['✓','Check-in','arb-checkin'],['◉','Súmula','arb-sumula']],
    'Segurança':[['⌂','Painel','seg-dashboard'],['▧','Ingresso','op-portaria'],['⌂','Alojamento','op-alojamento']],
    'Gerente operacional':[['⌂','Painel','op-dashboard'],['!','Ocorrências','op-ocorrencias'],['▧','Segurança','op-monitor-seg'],['▤','Bar','op-monitor-bar']],
    'Caixa do bar':[['⌂','Painel','caixa-dashboard'],['＋','Venda','caixa-venda'],['▤','Caixa','op-caixa'],['✓','Retirada','op-retirada']],
    'Bartender':[['⌂','Painel','bar-dashboard'],['▤','Fila','op-bar'],['◆','Pedido','op-pedido'],['✓','Entrega','bar-entrega']],
    'Garçom':[['⌂','Painel','garcom-dashboard'],['➤','Entregas','op-garcom'],['✓','Confirmar','garcom-entrega']],
    'Loja':[['⌂','Painel','loja-dashboard'],['▤','Pedidos','loja-staff-pedidos'],['✓','Retirada','loja-staff-retirada']],
    'promoter':[['⌂','Painel','promoter'],['✦','Link','promoter-link'],['▤','Vendas','promoter-vendas'],['$','Comissões','promoter-comissoes']],
    'patrocinador':[['⌂','Painel','sponsor-dashboard'],['▤','Entregas','sponsor-entregas'],['◇','Materiais','sponsor-materiais']],
    'Administrador':[['⌂','Painel','admin'],['◎','Operações','admin-operacoes'],['♫','Ingressos','admin-ingressos'],['$','Financeiro','admin-financeiro']]
  };
  var current = null; // perfil demonstrativo escolhido
  var bottomOriginal = null;

  window.INTERMED_DEMO = { profiles: PROFILES, environment: 'demonstracao', backend: null };

  function profileFor(role){ if(current && current.role===role) return current; return PROFILES.filter(function(p){return p.role===role})[0]||null; }

  window.demoEnter = function(key){
    var p = PROFILES.filter(function(x){return x.key===key})[0]; if(!p) return;
    current = p; sessionRole = p.role;
    var dest = afterLogin && by(afterLogin) && (by(afterLogin).role===p.role || p.role==='Administrador') ? afterLogin : p.start;
    afterLogin = null;
    try{ sessionStorage.setItem('intermed-demo-profile', p.key); }catch(e){}
    go(dest);
    toast('Perfil demonstrativo: '+p.label+'. Dados fictícios.');
  };
  window.demoSwitchProfile = function(){ sessionRole=null; afterLogin=null; go('login'); };

  // Login: grade com os 13 perfis
  var basePortal = renderPortal;
  renderPortal = function(){
    basePortal();
    var box = document.querySelector('.demoaccess');
    if(!box || box.dataset.enhanced) return;
    box.dataset.enhanced = '1';
    box.innerHTML = '<span class="demohint">Escolha um perfil para entrar na demonstração</span>'+
      '<div class="demoroles">'+PROFILES.map(function(p){
        return '<button type="button" class="'+(p.key==='admin'?'admin':'')+'" data-profile="'+p.key+'" onclick="demoEnter(\''+p.key+'\')"><i>'+p.icon+'</i><span><b>'+esc(p.label)+'</b><small>'+esc(p.desc)+'</small></span></button>';
      }).join('')+'</div>'+
      '<select id="demorole" hidden>'+PROFILES.map(function(p){return '<option value="'+p.key+'">'+esc(p.label)+'</option>'}).join('')+'</select>'+
      '<small class="muted">Login e permissões simulados. Não digite senhas nem dados reais: nenhum dado é enviado. Na produção, a função é atribuída pela organização, não escolhida pelo usuário.</small>';
    var intro = document.querySelector('.authform > p');
    if(intro) intro.insertAdjacentElement('afterend', box);
  };
  // O formulário "Entrar na demonstração" usa o perfil participante por padrão
  demoLogin = function(){ var sel=document.getElementById('demorole'); demoEnter(sel?sel.value:'participante'); };

  // Menu lateral: atalhos de acesso integral para o administrador e troca de perfil
  var baseNav = nav;
  nav = function(){
    baseNav();
    var n = document.getElementById('nav'); if(!n || !sessionRole) return;
    if(sessionRole==='Administrador' && !document.getElementById('search').value.trim()){
      n.insertAdjacentHTML('beforeend','<div class="navgroup">Acesso integral · visão de cada perfil</div>'+
        PROFILES.filter(function(p){return p.key!=='admin'}).map(function(p){
          return '<button onclick="go(\''+p.start+'\')"><span class="navicon">'+p.icon+'</span>'+esc(p.label)+'</button>';
        }).join(''));
    }
  };

  // Render: rótulo do perfil e menu inferior para todos os perfis
  var baseRender = render;
  render = function(){
    baseRender();
    var bar = document.querySelector('.mobilebottom'); if(!bar) return;
    if(bottomOriginal===null) bottomOriginal = bar.innerHTML;
    if(!sessionRole || !document.querySelector('.shell') || document.querySelector('.shell').hidden){ bar.hidden = true; return; }
    if(!current || current.role!==sessionRole) current = profileFor(sessionRole);
    var label = current ? current.label : sessionRole;
    var al = document.getElementById('accountlabel'), ar = document.getElementById('accountrole');
    if(al) al.textContent = sessionRole===ATHLETE ? 'Minha Intermed' : label;
    if(ar) ar.textContent = label + ' · demonstração';
    var items = sessionRole===ATHLETE ? null : (BOTTOM[current && BOTTOM[current.key] ? current.key : sessionRole] || []);
    var key = sessionRole + '|' + (current?current.key:'');
    if(bar.dataset.key !== key){
      bar.dataset.key = key;
      bar.innerHTML = items===null ? bottomOriginal : items.map(function(x){
        return '<button data-route="'+x[2]+'" onclick="go(\''+x[2]+'\')"><i>'+x[0]+'</i><span>'+esc(x[1])+'</span></button>';
      }).join('') + '<button data-route="__menu" onclick="document.querySelector(\'.side\').classList.add(\'open\')"><i>☰</i><span>Menu</span></button>';
    }
    bar.hidden = false;
    if(items!==null) bar.querySelectorAll('button').forEach(function(b){ b.classList.toggle('selected', b.dataset.route===active); });
  };

  // Faixa de ambiente demonstrativo e botão de troca de perfil
  var banner = document.createElement('div');
  banner.className = 'demobanner'; banner.setAttribute('role','note');
  banner.innerHTML = 'Ambiente de demonstração <small class="long">· dados fictícios · sem pagamentos, apostas ou dados pessoais reais</small><small class="short">· dados fictícios</small>';
  document.body.insertBefore(banner, document.body.firstChild);
  var logout = document.querySelector('.sidelogout');
  if(logout) logout.insertAdjacentHTML('beforebegin','<button class="btn primary switchprofile" onclick="demoSwitchProfile()">⇄ Trocar perfil de demonstração</button>');
  // Fecha o menu lateral ao tocar fora dele no celular
  document.addEventListener('click', function(e){
    var side = document.querySelector('.side');
    if(side && side.classList.contains('open') && !side.contains(e.target) && !e.target.closest('.mobilemenu,.mobilebottom')) side.classList.remove('open');
  });

  try{ var saved = sessionStorage.getItem('intermed-demo-profile'); if(saved){ var p=PROFILES.filter(function(x){return x.key===saved})[0]; if(p){ current=p; } } }catch(e){}
  render();
})();
