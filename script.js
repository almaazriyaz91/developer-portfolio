document.getElementById('year').textContent = new Date().getFullYear();

/* ---- Loader ---- */
(function(){
  var mark = document.getElementById('loaderMark');
  var name = "ALMAAZ RIYAZ";
  name.split('').forEach(function(ch, i){
    var s = document.createElement('span');
    s.textContent = ch === ' ' ? '\u00A0' : ch;
    s.style.animationDelay = (i * 0.035) + 's';
    if (i >= 7) s.classList.add('accent');
    mark.appendChild(s);
  });

  var bar = document.getElementById('loaderBar');
  var pct = document.getElementById('loaderPct');
  var loader = document.getElementById('loader');
  var p = 0;
  var interval = setInterval(function(){
    p += Math.random() * 18;
    if (p >= 100) p = 100;
    bar.style.setProperty('--p', p + '%');
    pct.textContent = Math.round(p) + '%';
    if (p >= 100) {
      clearInterval(interval);
      setTimeout(function(){
        loader.classList.add('done');
        document.body.style.overflow = '';
      }, 350);
    }
  }, 140);

  window.addEventListener('load', function(){
    p = Math.max(p, 92);
  });
})();

/* ---- Nav scroll state + mobile menu ---- */
var nav = document.getElementById('siteNav');
window.addEventListener('scroll', function(){
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

var menuToggle = document.getElementById('menuToggle');
var mobilePanel = document.getElementById('mobilePanel');
menuToggle.addEventListener('click', function(){
  var open = mobilePanel.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
mobilePanel.querySelectorAll('a').forEach(function(a){
  a.addEventListener('click', function(){
    mobilePanel.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---- Interactive effects (reveal, 3D tilt, glow, stagger) ---- */
var isFinePointer = window.matchMedia('(pointer: fine)').matches;
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var revealObserver = null;

if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
}

function observeReveals(){
  document.querySelectorAll('.reveal').forEach(function(el){
    if (el.classList.contains('in')) return;
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add('in');
    }
  });
}

function initTiltAndGlow(){
  if (!isFinePointer || reduceMotion) return;

  var visual = document.getElementById('heroVisual');
  var card = document.getElementById('avatarCard');
  if (visual && card && !visual.dataset.boundTilt) {
    visual.dataset.boundTilt = '1';
    visual.addEventListener('mousemove', function(e){
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'rotateY(' + (x * 22) + 'deg) rotateX(' + (-y * 22) + 'deg)';
    });
    visual.addEventListener('mouseleave', function(){
      card.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  document.querySelectorAll('[data-tilt]').forEach(function(cardEl){
    if (cardEl.dataset.boundTilt) return;
    cardEl.dataset.boundTilt = '1';
    cardEl.addEventListener('mousemove', function(e){
      var r = cardEl.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cardEl.style.transform = 'rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-6px)';
    });
    cardEl.addEventListener('mouseleave', function(){
      cardEl.style.transform = 'rotateY(0deg) rotateX(0deg) translateY(0)';
    });
  });

  document.querySelectorAll('.skill-card').forEach(function(el){
    if (el.dataset.boundGlow) return;
    el.dataset.boundGlow = '1';
    el.addEventListener('mousemove', function(e){
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

function applyStagger(){
  document.querySelectorAll('.skills-grid, .projects-grid').forEach(function(group){
    Array.from(group.children).forEach(function(child, i){
      child.style.setProperty('--i', i);
    });
  });
}

observeReveals();
initTiltAndGlow();
applyStagger();

/* ---- Backend Hydration (/api/portfolio) ---- */
(function hydrateFromBackend(){
  function setBrand(el, first, second, dotClass){
    if (!el) return;
    el.textContent = '';
    el.appendChild(document.createTextNode(first));
    var sep = document.createElement('span');
    if (dotClass) sep.className = dotClass;
    sep.textContent = '.';
    el.appendChild(sep);
    el.appendChild(document.createTextNode(second));
  }

  function setSectionHeading(el, mainText, accentText){
    if (!el) return;
    el.textContent = '';
    el.appendChild(document.createTextNode(mainText + ' '));
    var em = document.createElement('em');
    em.textContent = accentText;
    el.appendChild(em);
  }

  function renderPortfolio(data){
    if (!data || !data.profile) return;
    var p = data.profile;

    if (p.page_title) document.title = p.page_title;

    setBrand(document.querySelector('.logo'), p.brand_first, p.brand_second, 'dot');
    setBrand(document.querySelector('.footer-brand'), p.brand_first, p.brand_second, '');

    var navCta = document.querySelector('.nav-cta');
    if (navCta && p.nav_cta_text) navCta.textContent = p.nav_cta_text;

    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      var lines = heroTitle.querySelectorAll('.line');
      if (lines[0]) lines[0].textContent = p.hero_line_1;
      if (lines[1]) {
        lines[1].textContent = '';
        lines[1].appendChild(document.createTextNode(p.hero_line_2 + ' '));
        var accentEm = document.createElement('em');
        accentEm.className = 'accent';
        accentEm.textContent = p.hero_accent;
        lines[1].appendChild(accentEm);
      }
    }

    var heroSub = document.querySelector('.hero-sub');
    if (heroSub) heroSub.textContent = p.hero_subtitle;

    var heroTags = document.querySelector('.hero-tags');
    if (heroTags && Array.isArray(p.hero_tags)) {
      heroTags.textContent = '';
      p.hero_tags.forEach(function(tagText){
        var span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tagText;
        heroTags.appendChild(span);
      });
    }

    var avatarMono = document.querySelector('.avatar-mono');
    if (avatarMono) {
      avatarMono.textContent = '';
      avatarMono.appendChild(document.createTextNode(p.avatar_first));
      var avSpan = document.createElement('span');
      avSpan.textContent = p.avatar_second;
      avatarMono.appendChild(avSpan);
    }

    var aboutEyebrow = document.querySelector('#about .eyebrow');
    if (aboutEyebrow) aboutEyebrow.textContent = p.about_eyebrow;
    setSectionHeading(document.querySelector('#about .section-title'), p.about_title, p.about_title_accent);

    var aboutSideCardsWrap = document.querySelector('#about .about-side > div');
    if (aboutSideCardsWrap && Array.isArray(p.about_cards)) {
      aboutSideCardsWrap.textContent = '';
      p.about_cards.forEach(function(card){
        var cardDiv = document.createElement('div');
        cardDiv.className = 'about-card';
        var lbl = document.createElement('div');
        lbl.className = 'label';
        lbl.textContent = card.label;
        var val = document.createElement('div');
        val.className = 'value';
        val.textContent = card.value;
        cardDiv.appendChild(lbl);
        cardDiv.appendChild(val);
        aboutSideCardsWrap.appendChild(cardDiv);
      });
    }

    var aboutTextWrap = document.querySelector('#about .about-text');
    if (aboutTextWrap && Array.isArray(p.about_paragraphs)) {
      var aboutBtns = aboutTextWrap.querySelector('.about-buttons');
      Array.from(aboutTextWrap.querySelectorAll('p')).forEach(function(oldP){
        oldP.remove();
      });
      p.about_paragraphs.forEach(function(text){
        var para = document.createElement('p');
        para.textContent = text;
        if (aboutBtns) {
          aboutTextWrap.insertBefore(para, aboutBtns);
        } else {
          aboutTextWrap.appendChild(para);
        }
      });
    }

    document.querySelectorAll('a.linkedin, .footer-social a[aria-label="LinkedIn"]').forEach(function(a){
      if (p.linkedin_url) a.href = p.linkedin_url;
    });
    document.querySelectorAll('a.github, .footer-social a[aria-label="GitHub"]').forEach(function(a){
      if (p.github_url) a.href = p.github_url;
    });

    var skillsEyebrow = document.querySelector('#skills .eyebrow');
    if (skillsEyebrow) skillsEyebrow.textContent = p.skills_eyebrow;
    setSectionHeading(document.querySelector('#skills .section-title'), p.skills_title, p.skills_title_accent);

    var skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid && Array.isArray(data.skills)) {
      skillsGrid.textContent = '';
      data.skills.forEach(function(skill){
        var card = document.createElement('div');
        card.className = 'skill-card reveal';
        var icon = document.createElement('i');
        icon.className = skill.icon_class;
        if (skill.icon_color) icon.style.color = skill.icon_color;
        var nameSpan = document.createElement('span');
        nameSpan.className = 'skill-name';
        nameSpan.textContent = skill.name;
        card.appendChild(icon);
        card.appendChild(nameSpan);
        skillsGrid.appendChild(card);
      });
    }

    var projectsEyebrow = document.querySelector('#projects .eyebrow');
    if (projectsEyebrow) projectsEyebrow.textContent = p.projects_eyebrow;
    setSectionHeading(document.querySelector('#projects .section-title'), p.projects_title, p.projects_title_accent);

    var projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid && Array.isArray(data.projects)) {
      projectsGrid.textContent = '';
      data.projects.forEach(function(proj){
        var article = document.createElement('article');
        article.className = 'project-card reveal';
        article.setAttribute('data-tilt', '');

        var media = document.createElement('div');
        media.className = 'project-media';
        var badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = proj.badge;
        var glyph = document.createElement('span');
        glyph.className = 'glyph';
        glyph.textContent = proj.glyph;
        media.appendChild(badge);
        media.appendChild(glyph);

        var body = document.createElement('div');
        body.className = 'project-body';
        var title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = proj.title;
        var desc = document.createElement('p');
        desc.className = 'project-desc';
        desc.textContent = proj.description;

        var footer = document.createElement('div');
        footer.className = 'project-footer';
        var link = document.createElement('a');
        link.className = 'project-link';
        link.href = proj.live_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.appendChild(document.createTextNode('Visit Website '));
        var extIcon = document.createElement('i');
        extIcon.className = 'fa-solid fa-arrow-up-right-from-square';
        link.appendChild(extIcon);

        var tags = document.createElement('div');
        tags.className = 'project-tags';
        for (var i = 0; i < 3; i++) {
          var dot = document.createElement('span');
          if (i < (proj.active_dots || 0)) dot.className = 'active';
          tags.appendChild(dot);
        }

        footer.appendChild(link);
        footer.appendChild(tags);
        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(footer);
        article.appendChild(media);
        article.appendChild(body);
        projectsGrid.appendChild(article);
      });

      var moreDiv = document.createElement('div');
      moreDiv.className = 'project-more reveal';
      var moreIcon = document.createElement('i');
      moreIcon.className = 'fa-solid fa-layer-group';
      var moreSpan = document.createElement('span');
      moreSpan.textContent = p.projects_more_text || 'More projects landing soon';
      moreDiv.appendChild(moreIcon);
      moreDiv.appendChild(moreSpan);
      projectsGrid.appendChild(moreDiv);
    }

    var footerNote = document.querySelector('.footer-note');
    if (footerNote && p.footer_note) footerNote.textContent = p.footer_note;

    applyStagger();
    initTiltAndGlow();
    observeReveals();
  }

  fetch('/api/portfolio')
    .then(function(res){
      if (!res.ok) throw new Error('API unavailable');
      return res.json();
    })
    .then(renderPortfolio)
    .catch(function(){
      // Graceful fallback: keep static HTML content if backend is not reachable
    });
})();
