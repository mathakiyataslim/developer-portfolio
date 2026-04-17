 // ── Sidebar toggle ───────────────────────────────
  function toggleSidebar(){
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sb-overlay').classList.toggle('show');
  }
  function closeSidebar(){
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sb-overlay').classList.remove('show');
  }

  // ── Active nav link on scroll ────────────────────
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('#sidebar .nav-link');

  window.addEventListener('scroll', function(){
    var scrollY = window.scrollY + 80;
    sections.forEach(function(sec){
      var top = sec.offsetTop, h = sec.offsetHeight;
      if(scrollY >= top && scrollY < top + h){
        navLinks.forEach(function(l){ l.classList.remove('active'); });
        var active = document.querySelector('#sidebar .nav-link[href="#'+sec.id+'"]');
        if(active) active.classList.add('active');
      }
    });
  });

  // ── Skill bars animate on scroll ─────────────────
  var observed = false;
  var skillObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting && !observed){
        observed = true;
        document.querySelectorAll('.skill-fill').forEach(function(bar){
          bar.style.width = bar.getAttribute('data-width') + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  var skillsSection = document.getElementById('skills');
  if(skillsSection) skillObserver.observe(skillsSection);

  // ── Portfolio filter ─────────────────────────────
  document.querySelectorAll('.filter-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      document.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.remove('active'); });
      this.classList.add('active');
      var filter = this.getAttribute('data-filter');
      document.querySelectorAll('.port-item').forEach(function(item){
        var cat = item.getAttribute('data-cat');
        item.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
      });
    });
  });

  // ── Stat number counter ──────────────────────────
  var statsAnimated = false;
  var statsObserver = new IntersectionObserver(function(entries){
    if(entries[0].isIntersecting && !statsAnimated){
      statsAnimated = true;
      document.querySelectorAll('.stat-val').forEach(function(el){
        var target = parseInt(el.textContent.replace(/\D/g,''));
        var cur = 0, step = Math.ceil(target / 60);
        var t = setInterval(function(){
          cur = Math.min(cur + step, target);
          el.textContent = cur + (target > 100 ? '' : '');
          if(cur >= target) clearInterval(t);
        }, 25);
      });
    }
  }, { threshold: 0.5 });
  var statsSection = document.getElementById('stats');
  if(statsSection) statsObserver.observe(statsSection);
