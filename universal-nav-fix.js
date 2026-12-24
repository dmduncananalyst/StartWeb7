function sw7AppendPreparedStyle(node){if(node.tagName==='STYLE'&&Array.from(document.querySelectorAll('style[data-loading-source]')).some(s=>s.textContent===node.textContent))return;if(node.tagName==='LINK'&&node.rel==='stylesheet'&&Array.from(document.querySelectorAll('link[rel=stylesheet]')).some(s=>new URL(s.href).pathname===new URL(node.href).pathname))return;document.head.appendChild(node);}
function sw7HomeHref(pageUrl) {
  const current = new URL(pageUrl || document.baseURI);
  return current.protocol === 'file:' ? new URL('index.html', current).href : '/';
}

// Keep hosted routes intact and resolve them inside the checkout in direct file previews.
if (location.protocol === 'file:') {
  function sw7ResolveLocalLink(link) {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//')) return;
    const route = new URL(href, 'https://startweb7.com');
    const path = route.pathname.slice(1);
    const file = path.endsWith('/') || !path ? path + 'index.html' : path;
    link.href = new URL(file + route.search + route.hash, document.baseURI).href;
  }

  Promise.resolve().then(function () {
    document.querySelectorAll('a[href^="/"]').forEach(sw7ResolveLocalLink);
  });
  document.addEventListener('click', function (event) {
    const link = event.target.closest?.('a[href^="/"]');
    if (link) sw7ResolveLocalLink(link);
  }, true);
}

(function () {
  // Remember a click made while the shared chat script is still loading.
  document.addEventListener('click', function (event) {
    var trigger = event.target.closest && event.target.closest('a,button,[data-open-home-chat]');
    if (!trigger || window.sw7CustomerChatReady) return;
    var isCustomerButton = /^Grow Your Business$/i.test(trigger.textContent.replace(/\s+/g, ' ').trim());
    if (!trigger.hasAttribute('data-open-home-chat') && !isCustomerButton) return;
    event.preventDefault();
    event.stopPropagation();
    window.sw7PendingCustomerChat = true;
  }, true);
})();

(function () {
  const previousUniversalHeader = document.querySelector('.sw7-universal-header');
  const previousUniversalLogo = previousUniversalHeader && previousUniversalHeader.querySelector('.sw7-universal-brand img')
    ? previousUniversalHeader.querySelector('.sw7-universal-brand img')
    : null;
  document.querySelectorAll('.sw7-mobile-overlay,.sw7-compact-overlay').forEach(function (oldOverlay) { oldOverlay.remove(); });
  document.body.classList.remove('sw7-menu-open', 'sw7-compact-menu-open');
  {
    const sourceLogo = previousUniversalLogo || document.querySelector('.brand-logo img,.topbar .brand img,.brand img,header img.logo,.topbar img.logo,img.logo');
    // Keep the server-rendered brand connected while wiring up the menu.
    const staticBrand = previousUniversalHeader?.matches('[data-sw7-static-header]')
      && previousUniversalLogo?.matches('.sw7-universal-brand > img')
      && previousUniversalLogo.parentElement.querySelector('.sw7-brand-copy')
      ? previousUniversalLogo.parentElement : null;
    const header = staticBrand ? previousUniversalHeader : document.createElement('header');
    header.className = 'sw7-universal-header';
    header.id = 'sw7-responsive-header';
    const brand = staticBrand || document.createElement('a');
    brand.className = 'sw7-universal-brand';
    brand.href = sw7HomeHref();
    brand.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      sessionStore.setItem('sw7PaymentPhoneIntroSeenV1', '1');
      sessionStore.removeItem('sw7RestoreMenuRequested');
    });
    if (!staticBrand) {
      if (sourceLogo) {
        const logo = previousUniversalLogo || sourceLogo.cloneNode(true);
        logo.removeAttribute('class');
        logo.removeAttribute('style');
        brand.appendChild(logo);
      }
      const brandCopy = document.createElement('span');
      brandCopy.className = 'sw7-brand-copy';
      const brandName = document.createElement('span');
      brandName.className = 'sw7-brand-name';
      brandName.textContent = 'StartWeb7';
      const brandSlogan = document.createElement('span');
      brandSlogan.className = 'sw7-brand-slogan';
      brandSlogan.textContent = 'We bring leads to you.';
      brandCopy.append(brandName, brandSlogan);
      brand.appendChild(brandCopy);
    }
    const nav = document.createElement('nav');
    nav.className = 'sw7-clean-nav';
    nav.id = 'sw7-main-navigation';
    nav.setAttribute('aria-label', 'Main navigation');
    nav.innerHTML = "<a href=\"/\">Home</a><a href=\"about.html\">About</a><div class=\"sw7-clean-item sw7-services-item\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Services</a><div class=\"sw7-clean-menu\"><a href=\"services.html\">VIEW ALL SERVICES</a><a href=\"landing-page.html\">LANDING PAGE</a><a href=\"business-website.html\">BUSINESS WEBSITE</a><a href=\"seo-optimized-website.html\">SEO OPTIMIZED WEBSITE</a><a href=\"local-seo-services.html\">LOCAL SEO SERVICES</a><a href=\"essentials.html\">SEO + AEO ESSENTIALS</a><a href=\"competitive.html\">SEO + AEO COMPETITIVE</a><a href=\"dominance.html\">SEO + AEO DOMINANCE</a></div></div><div class=\"sw7-clean-item sw7-industries-item\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Industry</a><div class=\"sw7-clean-menu\"><a href=\"industries.html\">VIEW ALL INDUSTRIES</a><a href=\"lawyers.html\">LAWYERS</a><a href=\"/industries/restaurants/\">RESTAURANTS</a><a href=\"real-estate-agents.html\">REAL ESTATE</a><a href=\"collision-repair.html\">COLLISION REPAIR</a><a href=\"pool-construction.html\">POOL CONSTRUCTION</a><a href=\"general-contractors.html\">GENERAL CONTRACTORS</a><a href=\"electricians.html\">ELECTRICIANS</a><a href=\"roofing-companies.html\">ROOFING COMPANIES</a><a href=\"commercial-cleaning.html\">COMMERCIAL CLEANING</a><a href=\"security-services.html\">SECURITY SERVICES</a><a href=\"home-health-care.html\">HOME HEALTH CARE</a><a href=\"/industries/fitness/\">Fitness</a><a href=\"assisted-living.html\">ASSISTED LIVING</a><a href=\"doctors.html\">MEDICAL PRACTICES</a><a href=\"dentists.html\">DENTAL OFFICES</a><a href=\"accounting-firms.html\">ACCOUNTING FIRMS</a><a href=\"dermatology-practices.html\">DERMATOLOGY PRACTICES</a><a href=\"financial-advisors.html\">FINANCIAL ADVISORS</a><a href=\"insurance-agencies.html\">INSURANCE AGENCIES</a><a href=\"plastic-surgery-practices.html\">PLASTIC SURGERY PRACTICES</a><a href=\"veterinary.html\">VETERINARY</a><a href=\"interior-design.html\">INTERIOR DESIGN</a><a href=\"ecommerce.html\">E-Commerce</a></div></div><a href=\"pricing.html\">Pricing</a><div class=\"sw7-clean-item sw7-visual-dropdown sw7-resources-dropdown\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Business Growth</a><div class=\"sw7-clean-menu sw7-visual-menu sw7-resources-visual-menu\"><div class=\"sw7-visual-grid\"><a class=\"sw7-visual-tile\" href=\"resources-seo.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/seo.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">SEO</span></a><a class=\"sw7-visual-tile\" href=\"resources-ai-search.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/ai-search.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">AI SEARCH</span></a><a class=\"sw7-visual-tile\" href=\"resources-digital-marketing.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/digital-marketing.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">DIGITAL MARKETING</span></a><a class=\"sw7-visual-tile\" href=\"resources-paid-ads.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/paid-ads.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">PAID ADS</span></a><a class=\"sw7-visual-tile\" href=\"resources-websites.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/websites.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">WEBSITES</span></a></div></div></div><a href=\"instant-audit.html\">Instant Audit</a><a href=\"blog.html\">Blog</a><a href=\"reviews.html\">Reviews</a><div class=\"sw7-clean-item sw7-contact-item\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Contact</a><div class=\"sw7-clean-menu\"><a href=\"contact.html\">REACH OUT</a><a href=\"nationwide.html\">NATIONWIDE</a><a href=\"working-with-us.html\">WORKING WITH US</a><a href=\"support.html\">24/7 SUPPORT</a><a href=\"careers.html\">CONTRACTOR JOBS</a></div></div>";
    const mobileScrollTrack = document.createElement('div');
    mobileScrollTrack.className = 'sw7-mobile-scroll-track';
    mobileScrollTrack.setAttribute('aria-hidden', 'true');
    const mobileScrollThumb = document.createElement('div');
    mobileScrollThumb.className = 'sw7-mobile-scroll-thumb';
    mobileScrollTrack.appendChild(mobileScrollThumb);
    const compactMenuButton = document.createElement('button');
    compactMenuButton.className = 'sw7-compact-toggle';
    compactMenuButton.type = 'button';
    compactMenuButton.setAttribute('aria-label', 'Open menu');
    compactMenuButton.setAttribute('aria-controls', nav.id);
    compactMenuButton.setAttribute('aria-expanded', 'false');
    compactMenuButton.innerHTML = '<span></span><span></span><span></span>';
    const compactMenuOverlay = document.createElement('button');
    compactMenuOverlay.className = 'sw7-compact-overlay';
    compactMenuOverlay.type = 'button';
    compactMenuOverlay.setAttribute('aria-label', 'Close menu');
    /* The separate scroll rail looked like a broken gray bar in the compact menu.
       The menu itself has its own normal scrollbar, so never place this extra rail
       in the header. */
    const phone = document.createElement('a');
    phone.className = 'sw7-header-phone';
    phone.href = 'tel:+17473811883';
    phone.textContent = '747-381-1883';
    if (staticBrand) {
      for (const child of Array.from(header.children)) {
        if (child !== brand) child.remove();
      }
    } else {
      header.appendChild(brand);
    }
    header.append(phone, nav, compactMenuButton);
    /* Older pages use three different top navigation shells. Remove every
       legacy shell after the logo has been copied, so the shared header is
       the only navigation that can ever remain on screen. */
    document.querySelectorAll([
      'body > .page > .nav',
      'body > .nav',
      'body > .topbar-wrap',
      'body > header.header',
      'body > header.topbar',
      'body > .page > header.header',
      'body > .page > header.topbar'
    ].join(',')).forEach(function (oldNav) { oldNav.remove(); });
    if (!staticBrand) {
      if (previousUniversalHeader?.isConnected) previousUniversalHeader.replaceWith(header);
      else document.body.insertBefore(header, document.body.firstChild);
    }
    header.insertAdjacentElement('afterend', compactMenuOverlay);
    /* Keep the shared header behind the paint gate until its layout and
       menu artwork styles have been installed below. */
    const sessionStore = {
      getItem: function (key) {
        try { return window.sessionStorage.getItem(key); } catch (error) { return null; }
      },
      setItem: function (key, value) {
        try { window.sessionStorage.setItem(key, value); } catch (error) { /* file:// storage may be blocked */ }
      },
      removeItem: function (key) {
        try { window.sessionStorage.removeItem(key); } catch (error) { /* file:// storage may be blocked */ }
      }
    };
    const pageName = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
    if (/\.html$/i.test(pageName) && pageName !== 'index.html') {
      const pageBack = document.createElement('div');
      pageBack.className = 'sw7-page-back-bar';
      const pageBackLink = document.createElement('a');
      pageBackLink.className = 'sw7-page-back-link';
      pageBackLink.href = sw7HomeHref();
      pageBackLink.textContent = '← BACK';
      pageBackLink.addEventListener('click', function (event) {
        event.preventDefault();
        /* This is a real Back button: do not redirect or recreate a menu.
           The browser restores the visitor's actual previous state. */
        sessionStore.removeItem('sw7RestoreMenuRequested');
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = sw7HomeHref();
        }
      });
      pageBack.appendChild(pageBackLink);
      compactMenuOverlay.insertAdjacentElement('afterend', pageBack);
    }
    const fallbackStyle = document.createElement('style');
    fallbackStyle.textContent = `
      body{padding-top:78px!important}
      img[src$="menu-screen.png"]{clip-path:inset(0 0 0 10%)!important}
      .sw7-universal-header{position:fixed!important;z-index:2147483000!important;inset:0 0 auto!important;height:78px!important;background:#fff!important;color:#111!important;display:flex!important;align-items:center!important;justify-content:space-between!important;padding:0 4vw!important;box-sizing:border-box!important;box-shadow:0 1px 0 rgba(0,0,0,.08)!important}
      .sw7-universal-brand{display:flex!important;align-items:center!important;gap:13px!important;min-width:210px!important;color:#111!important;text-decoration:none!important;white-space:nowrap!important}.sw7-universal-brand img{display:block!important;width:112px!important;height:58px!important;object-fit:contain!important}.sw7-universal-brand span{font:900 17px/1 Arial,sans-serif!important;letter-spacing:.04em!important}
      .sw7-clean-nav{display:grid!important;grid-template-columns:repeat(10,minmax(0,1fr))!important;width:min(928px,calc(100vw - 300px))!important;height:78px!important;align-items:center!important;margin-left:34px!important;overflow:visible!important}.sw7-clean-nav>a,.sw7-clean-item{height:78px!important;display:flex!important;align-items:center!important;justify-content:center!important;position:relative!important}.sw7-clean-nav>a,.sw7-clean-trigger{font:500 13px/1 Arial,sans-serif!important;color:#111!important;text-decoration:none!important;white-space:nowrap!important}.sw7-down-arrow{display:inline-flex!important;align-items:center!important;justify-content:center!important;margin-left:4px!important;font-size:8px!important;cursor:pointer!important}
      @media(min-width:901px){.sw7-clean-nav>a,.sw7-clean-item{transition:background-color .18s ease!important}.sw7-clean-nav>a:hover,.sw7-clean-nav>a:focus-visible,.sw7-clean-item:hover,.sw7-clean-item:focus-within{background:#006ff1!important}.sw7-clean-nav>a:hover,.sw7-clean-nav>a:focus-visible,.sw7-clean-item:hover>.sw7-clean-trigger,.sw7-clean-item:focus-within>.sw7-clean-trigger{color:#fff!important}.sw7-clean-menu a:hover,.sw7-clean-menu a:focus-visible,.sw7-clean-sub>button:hover,.sw7-clean-sub>button:focus-visible{background:#dceeff!important}.sw7-website-group>.sw7-clean-submenu a:hover,.sw7-website-group>.sw7-clean-submenu a:focus-visible{color:#006ff1!important}.sw7-seo-group>.sw7-clean-submenu a:hover,.sw7-seo-group>.sw7-clean-submenu a:focus-visible{color:#00a978!important}.sw7-clean-submenu{position:relative!important;left:0!important;right:auto!important;top:0!important;width:100%!important;min-width:0!important;transform:none!important;box-sizing:border-box!important}}
      .sw7-clean-menu{position:absolute!important;z-index:2147483001!important;top:78px!important;left:0!important;min-width:270px!important;padding:10px!important;background:#f4f3ef!important;box-shadow:0 20px 50px rgba(0,0,0,.2)!important;opacity:0!important;visibility:hidden!important;transform:translateY(8px)!important}.sw7-contact-item>.sw7-clean-menu{left:0!important;right:auto!important;min-width:210px!important}.sw7-clean-item:not(.sw7-services-item):hover>.sw7-clean-menu,.sw7-clean-item:not(.sw7-services-item):focus-within>.sw7-clean-menu,.sw7-clean-item.open>.sw7-clean-menu{opacity:1!important;visibility:visible!important;transform:none!important}
      .sw7-clean-menu a,.sw7-clean-sub>button{display:flex!important;align-items:center!important;justify-content:space-between!important;width:100%!important;padding:13px 14px!important;border:0!important;background:transparent!important;color:#111!important;text-decoration:none!important;font:800 12px/1.2 Arial!important;letter-spacing:.04em!important;box-sizing:border-box!important;cursor:pointer!important}.sw7-clean-sub{position:relative!important}.sw7-clean-sub>button.sw7-website-button{color:#0784ff!important;border-left:4px solid #0784ff!important}.sw7-management-toggle{display:flex!important;align-items:center!important;justify-content:space-between!important;width:100%!important;min-height:46px!important;padding:13px 14px!important;border:0!important;border-left:4px solid #00a978!important;background:transparent!important;color:#00a978!important;-webkit-text-fill-color:#00a978!important;visibility:visible!important;opacity:1!important;font:800 12px/1.2 Arial,sans-serif!important;letter-spacing:.04em!important;box-sizing:border-box!important;cursor:pointer!important}.sw7-management-toggle:hover,.sw7-management-toggle:focus-visible{background:#dceeff!important;outline:none!important}.sw7-management-toggle>span{display:inline-flex!important;color:#00a978!important;-webkit-text-fill-color:#00a978!important;font-size:11px!important}.sw7-clean-submenu{position:static!important;display:none!important;min-width:0!important;padding:0 0 6px 15px!important;background:#fff!important;box-shadow:none!important;opacity:1!important;visibility:visible!important;transform:none!important}.sw7-clean-sub.open>.sw7-clean-submenu{display:block!important}
      .sw7-page-back-bar{display:none!important;height:46px!important;align-items:center!important;padding:0 5vw!important;background:#fff!important;border-bottom:1px solid #e4e9ef!important;box-sizing:border-box!important}.sw7-page-back-link{display:inline-flex!important;align-items:center!important;min-height:34px!important;color:#07101c!important;text-decoration:none!important;font:900 11px/1 Arial,sans-serif!important;letter-spacing:.1em!important}.sw7-page-back-link:hover,.sw7-page-back-link:focus-visible{color:#006ff1!important;outline:none!important}
      .sw7-compact-toggle,.sw7-compact-overlay{display:none!important}
      .global-contact-block{padding-top:64px!important;padding-bottom:48px!important}
      .global-contact-block .contact-options{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:start!important;gap:28px!important}
      .global-contact-block .contact-option{position:relative!important;min-height:0!important;padding:0!important;border:0!important;background:transparent!important;box-sizing:border-box!important;text-decoration:none!important;gap:8px!important}
      .global-contact-block .contact-label{display:block!important;margin:0!important;line-height:.95!important}
      .global-contact-block a.contact-option{cursor:pointer!important}
      .global-contact-block a.contact-option:hover,.global-contact-block a.contact-option:focus-visible,.global-contact-block .email-option:hover,.global-contact-block .email-option:focus-within,.global-contact-block .form-trigger-block:hover,.global-contact-block .form-trigger-block:focus-within{background:transparent!important;transform:none!important;outline:none!important}
      .global-contact-block .contact-option strong,.global-contact-block .contact-option>a,.global-contact-block .email-address-btn{display:flex!important;align-items:center!important;width:100%!important;min-height:48px!important;padding:12px 14px!important;border:1px solid #9fb3c8!important;background:#fff!important;color:#07101c!important;box-sizing:border-box!important;font-weight:800!important;text-align:left!important;text-decoration:none!important;cursor:pointer!important}
      .global-contact-block .email-address-btn:hover,.global-contact-block .email-address-btn:focus-visible{border-color:#0784ff!important;box-shadow:0 0 0 3px rgba(7,132,255,.14)!important;outline:none!important}
      .global-contact-block .email-address-btn{position:relative!important;justify-content:space-between!important;padding-right:38px!important}
      .global-contact-block .home-contact-options .email-address-btn{justify-content:center!important;text-align:center!important;padding:12px 0!important}
      .global-contact-block .email-address-btn:after{display:none!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-contact-menu{position:relative!important;display:block!important;width:100%!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-contact-menu summary{list-style:none!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-contact-menu summary::-webkit-details-marker{display:none!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-contact-menu[open] .email-options{display:grid!important;gap:0!important}
      .global-contact-block .email-option{z-index:4!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options{position:absolute!important;z-index:5!important;top:100%!important;left:0!important;right:0!important;display:none!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important;border:1px solid #9fb3c8!important;border-top:0!important;background:#fff!important;box-sizing:border-box!important;box-shadow:0 16px 28px rgba(7,16,28,.14)!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options.open{display:grid!important;gap:0!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options a,:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options button{display:flex!important;align-items:center!important;width:100%!important;min-height:46px!important;margin:0!important;padding:11px 14px!important;border:0!important;border-top:1px solid #e1e6ec!important;background:#fff!important;color:#07101c!important;box-sizing:border-box!important;text-align:left!important;text-decoration:none!important;font-weight:800!important;cursor:pointer!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options a,:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options button{font:700 clamp(14px,1.25vw,19px)/1.25 Arial,sans-serif!important;letter-spacing:-.02em!important}
      :is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options a:hover,:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options a:focus-visible,:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options button:hover,:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options button:focus-visible{background:#edf6ff!important;color:#006ff1!important;outline:none!important}
      @media(max-width:640px){.sw7-clean-trigger .sw7-down-arrow{flex:0 0 30px!important;width:30px!important;height:30px!important;margin-left:8px!important;border:1px solid #0784ff!important;background:#edf6ff!important;color:#006ff1!important;box-sizing:border-box!important}.sw7-clean-trigger .sw7-down-arrow:hover,.sw7-clean-trigger .sw7-down-arrow:focus{background:#0784ff!important;color:#fff!important}}
      @media(max-width:900px){.global-contact-block{padding-top:48px!important;padding-bottom:72px!important}.global-contact-block .contact-options{grid-template-columns:1fr!important;gap:30px!important}.global-contact-block .contact-option{min-height:auto!important;padding:0!important}:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options{position:static!important;width:100%!important}:is(.global-contact-block,.sw7-header-contacts,.sw7-mobile-contacts) .email-options.open{display:grid!important}}
      @media(max-width:600px){.global-contact-block .form-fields{grid-template-columns:1fr!important}}
      @media(min-width:901px){body{padding-top:86px!important}.sw7-universal-header{height:86px!important;justify-content:flex-start!important;padding:0 4vw!important}.sw7-universal-brand{min-width:220px!important}.sw7-clean-nav{flex:1 1 auto!important;width:auto!important;max-width:none!important;height:86px!important;margin-left:clamp(42px,7vw,130px)!important;border-left:1px solid #e4e9ef!important}.sw7-clean-nav>a,.sw7-clean-item{height:86px!important;border-right:1px solid #e4e9ef!important}.sw7-clean-menu{top:86px!important}}
      @media(max-width:900px){body{padding-top:118px!important}.sw7-universal-header{height:118px!important;display:block!important;padding:0!important;overflow:visible!important}.sw7-universal-brand{height:70px!important;width:max-content!important;margin:0 auto!important;justify-content:center!important;gap:8px!important}.sw7-universal-brand img{width:82px!important;height:52px!important}.sw7-universal-brand span{font-size:14px!important}.sw7-clean-nav{position:absolute!important;inset:70px 0 auto!important;width:100%!important;height:48px!important;margin:0!important;padding:0 5px!important;background:#fff!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:0!important;overflow:visible!important;box-sizing:border-box!important;border-top:1px solid #e5e5e5!important}.sw7-clean-nav>a,.sw7-clean-item{display:flex!important;align-items:center!important;justify-content:center!important;width:auto!important;height:47px!important;min-height:47px!important;min-width:0!important;flex:0 1 auto!important}.sw7-clean-nav>a,.sw7-clean-trigger{display:flex!important;align-items:center!important;justify-content:center!important;min-height:47px!important;font:800 clamp(8px,2.55vw,11px)/1 Arial,sans-serif!important;text-transform:uppercase!important;letter-spacing:0!important;text-align:center!important}.sw7-clean-trigger .sw7-down-arrow{flex-basis:20px!important;width:20px!important;height:26px!important;margin:0 -4px 0 2px!important;font-size:7px!important}.sw7-clean-menu{position:fixed!important;left:6px!important;right:6px!important;top:112px!important;width:auto!important;min-width:0!important;max-height:calc(100dvh - 118px)!important;overflow-y:auto!important}.sw7-contact-item>.sw7-clean-menu{left:6px!important;right:6px!important}.sw7-clean-submenu{position:static!important;display:none!important;opacity:1!important;visibility:visible!important;transform:none!important;box-shadow:none!important;padding:0 0 6px 15px!important}.sw7-clean-sub.open>.sw7-clean-submenu{display:block!important}}
      @media(max-width:640px){
        body{padding-top:86px!important}.sw7-page-back-bar{padding:0 22px!important}.sw7-universal-header{z-index:2147483002!important;height:86px!important;padding:0 28px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;overflow:visible!important}.sw7-universal-brand{min-width:0!important;width:auto!important;height:auto!important;margin:0!important}.sw7-compact-toggle{position:fixed!important;z-index:2147483004!important;top:20px!important;right:24px!important;width:46px!important;height:46px!important;border:1px solid #d8dee6!important;background:#fff!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;cursor:pointer!important}.sw7-compact-toggle span{display:block!important;width:21px!important;height:2px!important;background:#07101c!important;transition:transform .24s ease,opacity .2s ease!important}.sw7-universal-header.compact-open .sw7-compact-toggle span:nth-child(1){transform:translateY(7px) rotate(45deg)!important}.sw7-universal-header.compact-open .sw7-compact-toggle span:nth-child(2){opacity:0!important}.sw7-universal-header.compact-open .sw7-compact-toggle span:nth-child(3){transform:translateY(-7px) rotate(-45deg)!important}.sw7-compact-overlay{position:fixed!important;z-index:2147483001!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;background:rgba(7,16,28,.55)!important;opacity:0!important;visibility:hidden!important;display:block!important;transition:opacity .25s ease,visibility .25s ease!important}.sw7-universal-header.compact-open+.sw7-compact-overlay{opacity:1!important;visibility:visible!important}.sw7-clean-nav{position:fixed!important;z-index:2147483003!important;top:0!important;right:0!important;bottom:0!important;left:auto!important;width:min(390px,88vw)!important;height:100dvh!important;margin:0!important;padding:86px 22px 30px!important;background:#fff!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;overflow-y:auto!important;border:0!important;box-shadow:-28px 0 70px rgba(7,16,28,.22)!important;transform:translateX(105%)!important;transition:transform .3s ease!important}.sw7-universal-header.compact-open .sw7-clean-nav{transform:none!important}.sw7-clean-nav>a,.sw7-clean-item{display:block!important;width:100%!important;height:auto!important;min-height:58px!important;border:0!important;border-bottom:1px solid #e4e9ef!important;background:#fff!important}.sw7-clean-nav>a,.sw7-clean-trigger{display:flex!important;align-items:center!important;justify-content:space-between!important;min-height:58px!important;padding:0 12px!important;color:#111!important;font:800 15px/1 Arial,sans-serif!important;text-transform:uppercase!important;letter-spacing:.03em!important}.sw7-clean-item:hover,.sw7-clean-item:focus-within,.sw7-clean-nav>a:hover,.sw7-clean-nav>a:focus-visible{background:#f4f7fb!important;color:#006ff1!important}.sw7-clean-item:hover>.sw7-clean-trigger,.sw7-clean-item:focus-within>.sw7-clean-trigger{color:#006ff1!important}.sw7-clean-menu,.sw7-contact-item>.sw7-clean-menu,.sw7-industries-item>.sw7-clean-menu{position:static!important;width:100%!important;min-width:0!important;max-height:none!important;margin:0!important;padding:4px 0 10px 12px!important;background:#f4f7fb!important;box-shadow:none!important;opacity:0!important;visibility:hidden!important;display:none!important;transform:none!important}.sw7-clean-item.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important}.sw7-services-item.open>.sw7-clean-menu{display:flex!important;flex-direction:column!important;opacity:1!important;visibility:visible!important}.sw7-services-item>.sw7-clean-menu>.sw7-clean-sub{display:block!important;flex:0 0 auto!important;visibility:visible!important;opacity:1!important}.sw7-clean-menu a,.sw7-clean-sub>button{min-height:46px!important;padding:11px 12px!important;font-size:11px!important}.sw7-clean-submenu{position:static!important;width:100%!important;padding-left:12px!important}.sw7-compact-menu-open{overflow:hidden!important}
      }
    `;
    sw7AppendPreparedStyle(fallbackStyle);
    const industriesNavStyle = document.createElement('style');
    industriesNavStyle.textContent = `
      .sw7-clean-nav{grid-template-columns:repeat(10,minmax(0,1fr))!important;width:min(928px,calc(100vw - 300px))!important}
      .sw7-industries-item>.sw7-clean-menu{left:0!important;right:auto!important;min-width:235px!important}
      @media(max-width:640px){.sw7-clean-nav{width:min(390px,88vw)!important}.sw7-industries-item>.sw7-clean-menu{position:static!important;width:100%!important;min-width:0!important}}
    `;
    sw7AppendPreparedStyle(industriesNavStyle);
    const compactDesktopNavStyle = document.createElement('style');
    compactDesktopNavStyle.textContent = `
      @media(min-width:641px) and (max-width:640px){
        body{padding-top:78px!important}
        .sw7-universal-header{height:78px!important;display:flex!important;padding:0 14px!important;overflow:visible!important}
        .sw7-universal-brand{box-sizing:border-box!important;height:78px!important;width:195px!important;min-width:195px!important;margin:0!important;padding-right:18px!important;justify-content:flex-start!important;gap:7px!important}
        .sw7-universal-brand img{width:82px!important;height:52px!important}.sw7-universal-brand span{font-size:14px!important}
        .sw7-compact-toggle,.sw7-compact-overlay{display:none!important}
        .sw7-clean-nav,.sw7-universal-header.compact-open .sw7-clean-nav{position:static!important;inset:auto!important;flex:1 1 auto!important;width:auto!important;height:78px!important;margin:0!important;padding:0!important;display:grid!important;grid-template-columns:repeat(10,minmax(0,1fr))!important;grid-template-rows:none!important;transform:none!important;overflow:visible!important;background:#fff!important;box-shadow:none!important;border-left:1px solid #e4e9ef!important;border-top:0!important}
        .sw7-clean-nav>a,.sw7-clean-item{display:flex!important;width:auto!important;height:78px!important;min-height:78px!important;align-items:center!important;justify-content:center!important;border:0!important;border-right:1px solid #e4e9ef!important;border-bottom:0!important;background:#fff!important}
        .sw7-clean-nav>a,.sw7-clean-trigger{min-height:78px!important;padding:0 3px!important;justify-content:center!important;color:#111!important;font:800 clamp(9px,1.05vw,11px)/1 Arial,sans-serif!important;letter-spacing:0!important;text-align:center!important;white-space:nowrap!important}
        .sw7-clean-item{position:relative!important;align-self:stretch!important}
        .sw7-clean-item>.sw7-clean-trigger{display:flex!important;width:100%!important;height:78px!important;min-height:78px!important;align-items:center!important;justify-content:center!important}
        .sw7-clean-trigger .sw7-down-arrow{display:inline!important;flex:0 0 auto!important;width:auto!important;height:auto!important;margin-left:6px!important;border:0!important;background:transparent!important;color:#111!important;font-size:7px!important}
        .sw7-clean-item.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important}
        .sw7-services-item.open>.sw7-clean-menu{display:flex!important;flex-direction:column!important}
        .sw7-clean-menu,.sw7-contact-item>.sw7-clean-menu,.sw7-industries-item>.sw7-clean-menu{position:absolute!important;z-index:2147483005!important;top:78px!important;left:0!important;right:auto!important;width:min(390px,94vw)!important;min-width:0!important;max-height:calc(100dvh - 78px)!important;margin:0!important;padding:8px!important;overflow-y:auto!important;background:#f4f7fb!important;box-shadow:0 16px 36px rgba(7,16,28,.2)!important}
        .sw7-clean-menu a,.sw7-clean-sub>button{min-height:46px!important;padding:11px 12px!important;font-size:11px!important}
      }
    `;
    sw7AppendPreparedStyle(compactDesktopNavStyle);
    const mobileMenuStyle = document.createElement('style');
    mobileMenuStyle.textContent = `
      .sw7-mobile-scroll-track{display:none}
      @media(max-width:640px){
        body{padding-top:86px!important}
        .sw7-universal-header{height:86px!important;padding:0 24px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;overflow:visible!important}
        .sw7-universal-brand{height:86px!important;width:auto!important;min-width:0!important;margin:0!important;gap:8px!important}
        .sw7-universal-brand img{width:82px!important;height:54px!important}.sw7-universal-brand span{font-size:15px!important}
        .sw7-compact-toggle{display:flex!important;position:fixed!important;top:20px!important;right:22px!important;width:46px!important;height:46px!important}
        .sw7-compact-overlay{display:block!important}
        .sw7-clean-nav{position:fixed!important;z-index:2147483003!important;top:0!important;right:0!important;bottom:auto!important;left:auto!important;box-sizing:border-box!important;width:min(350px,90vw)!important;height:100vh!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;padding:82px 28px 24px 18px!important;display:block!important;overflow-x:hidden!important;overflow-y:scroll!important;-webkit-overflow-scrolling:touch!important;overscroll-behavior-y:contain!important;touch-action:pan-y!important;scrollbar-gutter:stable!important;scrollbar-width:thin!important;scrollbar-color:#7f8790 #e1e5e9!important;background:#fff!important;box-shadow:-24px 0 60px rgba(7,16,28,.2)!important;border:0!important;transform:translateX(105%)!important}
        .sw7-clean-nav::-webkit-scrollbar{width:7px!important}.sw7-clean-nav::-webkit-scrollbar-track{background:#e8edf3!important}.sw7-clean-nav::-webkit-scrollbar-thumb{background:#0784ff!important;border-radius:8px!important}
        .sw7-mobile-scroll-track{display:none!important;position:fixed!important;z-index:2147483640!important;top:86px!important;right:4px!important;bottom:10px!important;width:10px!important;border-radius:10px!important;background:#d7dde5!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;touch-action:none!important}
        .sw7-universal-header.compact-open .sw7-mobile-scroll-track{display:block!important}
        .sw7-universal-header.compact-open::after{content:none!important;display:none!important}
        .sw7-mobile-scroll-thumb{position:absolute!important;top:0!important;right:0!important;width:10px!important;height:120px;min-height:52px!important;border-radius:10px!important;background:#0784ff!important;box-shadow:0 0 0 1px rgba(0,77,160,.18)!important;cursor:grab!important}
        .sw7-universal-header.compact-open .sw7-clean-nav{transform:none!important}
        .sw7-clean-nav>a,.sw7-clean-item{display:block!important;flex:0 0 auto!important;width:100%!important;height:auto!important;min-height:54px!important;border-bottom:1px solid #e4e9ef!important;background:#fff!important}
        .sw7-clean-nav>a,.sw7-clean-trigger{display:flex!important;min-height:54px!important;padding:0 10px!important;align-items:center!important;justify-content:space-between!important;font:800 14px/1 Arial,sans-serif!important}
        .sw7-clean-trigger .sw7-down-arrow{display:flex!important;flex:0 0 28px!important;width:28px!important;height:28px!important;margin-left:10px!important;border:1px solid #0784ff!important;background:#edf6ff!important;color:#006ff1!important;font-size:7px!important}
        .sw7-clean-menu,.sw7-contact-item>.sw7-clean-menu,.sw7-industries-item>.sw7-clean-menu{position:static!important;width:100%!important;min-width:0!important;max-height:none!important;margin:0!important;padding:5px 0 10px 10px!important;display:none!important;overflow:visible!important;background:#f6f8fb!important;box-shadow:none!important;opacity:0!important;visibility:hidden!important;transform:none!important}
        .sw7-clean-item.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important}.sw7-services-item.open>.sw7-clean-menu{display:block!important}
        .sw7-clean-menu a,.sw7-clean-sub>button{min-height:42px!important;padding:10px 12px!important;font-size:11px!important}
        .sw7-services-item.open .sw7-clean-submenu{display:block!important;padding:0 0 5px 12px!important}.sw7-services-item.open .sw7-clean-sub>button{pointer-events:none!important}.sw7-services-item.open .sw7-clean-sub>button span{display:none!important}
        .sw7-clean-submenu a{min-height:39px!important}
      }
    `;
    sw7AppendPreparedStyle(mobileMenuStyle);
    function updateMobileScrollThumb() {
      if (window.innerWidth > 640) return;
      const trackHeight = mobileScrollTrack.clientHeight;
      const scrollRange = nav.scrollHeight - nav.clientHeight;
      if (!trackHeight || scrollRange <= 1) {
        mobileScrollThumb.style.height = Math.max(52, Math.round(trackHeight * .28)) + 'px';
        mobileScrollThumb.style.transform = 'translateY(0)';
        return;
      }
      const thumbHeight = Math.max(44, Math.round(trackHeight * nav.clientHeight / nav.scrollHeight));
      const thumbRange = Math.max(0, trackHeight - thumbHeight);
      const thumbTop = scrollRange ? Math.round(thumbRange * nav.scrollTop / scrollRange) : 0;
      mobileScrollThumb.style.height = thumbHeight + 'px';
      mobileScrollThumb.style.transform = 'translateY(' + thumbTop + 'px)';
    }
    function revealMobileDropdown(item) {
      if (!item || !window.matchMedia('(max-width:640px)').matches) return;
      window.requestAnimationFrame(function () {
        const topPadding = 94;
        const targetTop = Math.max(0, item.offsetTop - topPadding);
        nav.scrollTo({ top: targetTop, behavior: 'smooth' });
        updateMobileScrollThumb();
        window.setTimeout(updateMobileScrollThumb, 80);
        window.setTimeout(updateMobileScrollThumb, 180);
        window.setTimeout(updateMobileScrollThumb, 350);
      });
    }
    nav.addEventListener('scroll', updateMobileScrollThumb, { passive: true });
    window.addEventListener('resize', updateMobileScrollThumb);
    new MutationObserver(function () { window.requestAnimationFrame(updateMobileScrollThumb); }).observe(nav, { attributes: true, subtree: true, attributeFilter: ['class'] });
    let scrollDragStartY = 0;
    let scrollDragStartTop = 0;
    mobileScrollThumb.addEventListener('pointerdown', function (event) {
      event.preventDefault();
      scrollDragStartY = event.clientY;
      scrollDragStartTop = nav.scrollTop;
      mobileScrollThumb.setPointerCapture(event.pointerId);
    });
    mobileScrollThumb.addEventListener('pointermove', function (event) {
      if (!mobileScrollThumb.hasPointerCapture(event.pointerId)) return;
      event.preventDefault();
      const trackRange = mobileScrollTrack.clientHeight - mobileScrollThumb.offsetHeight;
      const scrollRange = nav.scrollHeight - nav.clientHeight;
      if (trackRange > 0) nav.scrollTop = scrollDragStartTop + (event.clientY - scrollDragStartY) * scrollRange / trackRange;
    });
    mobileScrollTrack.addEventListener('pointerdown', function (event) {
      if (event.target === mobileScrollThumb) return;
      const rect = mobileScrollTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      nav.scrollTop = ratio * (nav.scrollHeight - nav.clientHeight);
    });
    const mobileBackStyle = document.createElement('style');
    mobileBackStyle.textContent = `
      @media(max-width:640px){
        body{padding-top:132px!important}
        body.sw7-page-index,body[data-sw7-page="home"]{padding-top:86px!important}
        .sw7-page-back-bar{position:fixed!important;z-index:2147483001!important;top:86px!important;right:0!important;left:0!important;display:flex!important;height:46px!important;align-items:center!important;padding:0 22px!important;background:#fff!important;border-bottom:1px solid #e4e9ef!important}
      }
    `;
    sw7AppendPreparedStyle(mobileBackStyle);
    function setCompactMenu(open) {
      const wasOpen = header.classList.contains('compact-open');
      header.classList.toggle('compact-open', open);
      document.body.classList.toggle('sw7-compact-menu-open', open);
      document.documentElement.classList.toggle('sw7-compact-menu-open', open);
      compactMenuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      compactMenuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (!open) {
        nav.querySelectorAll('.open').forEach(function (item) { item.classList.remove('open'); });
        sessionStore.removeItem('sw7CompactMenuState');
      }
      if (!open && wasOpen) {
        nav.querySelectorAll('[aria-expanded="true"]').forEach(function (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
        });
        nav.scrollTop = 0;
        if (getComputedStyle(compactMenuButton).display !== 'none') compactMenuButton.focus({ preventScroll: true });
      }
      window.requestAnimationFrame(updateMobileScrollThumb);
    }
    function saveCompactMenuState(link) {
      /* Do not leave a saved menu behind when navigation happened normally. */
      if (!header.classList.contains('compact-open')) {
        sessionStore.removeItem('sw7CompactMenuState');
        return;
      }
      const item = link.closest('.sw7-clean-item');
      let itemName = '';
      if (item && item.classList.contains('sw7-services-item')) itemName = 'services';
      if (item && item.classList.contains('sw7-industries-item')) itemName = 'industries';
      if (item && item.classList.contains('sw7-contact-item')) itemName = 'contact';
      const subsection = link.closest('.sw7-clean-sub');
      const subsections = item ? Array.from(item.querySelectorAll(':scope > .sw7-clean-menu > .sw7-clean-sub')) : [];
      sessionStore.setItem('sw7CompactMenuState', JSON.stringify({
        returnUrl: window.location.href,
        destinationUrl: link.href,
        itemName: itemName,
        subsectionIndex: subsection ? subsections.indexOf(subsection) : -1,
        scrollTop: nav.scrollTop
      }));
    }
    let restoringCompactMenu = false;
    function restoreCompactMenuState() {
      if (sessionStore.getItem('sw7RestoreMenuRequested') !== '1') return;
      let state;
      try { state = JSON.parse(sessionStore.getItem('sw7CompactMenuState') || 'null'); } catch (error) { state = null; }
      if (!state || state.returnUrl !== window.location.href || !window.matchMedia('(max-width:640px)').matches) return;
      sessionStore.removeItem('sw7RestoreMenuRequested');
      restoringCompactMenu = true;
      window.requestAnimationFrame(function () {
        window.setTimeout(function () {
          setCompactMenu(true);
          const item = state.itemName ? header.querySelector('.sw7-' + state.itemName + '-item') : null;
          if (item) {
            item.classList.add('open');
            item.querySelector('.sw7-clean-trigger').setAttribute('aria-expanded', 'true');
            const subsections = item.querySelectorAll(':scope > .sw7-clean-menu > .sw7-clean-sub');
            if (state.subsectionIndex >= 0 && subsections[state.subsectionIndex]) subsections[state.subsectionIndex].classList.add('open');
          }
          nav.scrollTop = state.scrollTop || 0;
          window.setTimeout(function () { restoringCompactMenu = false; }, 350);
        }, 0);
      });
    }
    compactMenuButton.addEventListener('click', function (event) {
      event.stopPropagation();
      setCompactMenu(!header.classList.contains('compact-open'));
    });
    compactMenuOverlay.addEventListener('click', function () { setCompactMenu(false); });
    nav.querySelectorAll('a:not(.sw7-clean-trigger)').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width:640px)').matches) {
          saveCompactMenuState(link);
        }
      });
    });
    header.querySelectorAll('.sw7-clean-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        if (event.target.closest('.sw7-down-arrow')) {
          event.preventDefault();
          event.stopPropagation();
          const item = trigger.closest('.sw7-clean-item');
          const willOpen = !item.classList.contains('open');
          header.querySelectorAll('.sw7-clean-item.open').forEach(function (otherItem) {
            if (otherItem !== item) otherItem.classList.remove('open');
          });
          item.classList.toggle('open', willOpen);
          if (window.matchMedia('(max-width:640px)').matches) revealMobileDropdown(item);
        } else if (window.matchMedia('(max-width:640px)').matches) {
            saveCompactMenuState(trigger);
        }
      });
    });
    header.querySelectorAll('.sw7-clean-sub>button,.sw7-management-toggle').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        const subsection = button.closest('.sw7-clean-sub');
        subsection.parentElement.querySelectorAll('.sw7-clean-sub.open').forEach(function (otherSubsection) {
          if (otherSubsection !== subsection) otherSubsection.classList.remove('open');
        });
        subsection.classList.toggle('open');
        button.setAttribute('aria-expanded', subsection.classList.contains('open') ? 'true' : 'false');
      });
      button.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          button.click();
        }
      });
    });
    const servicesItem = header.querySelector('.sw7-clean-item');
    if (servicesItem) {
      let servicesHoverTimer;
      servicesItem.addEventListener('mouseenter', function () {
        window.clearTimeout(servicesHoverTimer);
        if (window.matchMedia('(min-width:641px) and (hover:hover) and (pointer:fine)').matches) {
          servicesHoverTimer = window.setTimeout(function () {
            servicesItem.classList.add('open');
          }, 240);
        }
      });
      servicesItem.querySelectorAll('.sw7-clean-sub').forEach(function (subsection) {
        subsection.addEventListener('mouseenter', function () {
          if (window.matchMedia('(min-width:641px) and (hover:hover) and (pointer:fine)').matches) {
            window.clearTimeout(servicesHoverTimer);
            servicesItem.classList.add('open');
            subsection.classList.add('open');
          }
        });
        subsection.addEventListener('focusin', function () {
          subsection.classList.add('open');
        });
      });
      servicesItem.addEventListener('mouseleave', function () {
        window.clearTimeout(servicesHoverTimer);
        servicesHoverTimer = window.setTimeout(function () {
          servicesItem.classList.remove('open');
          servicesItem.querySelectorAll('.sw7-clean-sub.open').forEach(function (subsection) {
            subsection.classList.remove('open');
          });
        }, 20);
      });
    }
    const contactItem = header.querySelector('.sw7-contact-item');
    if (contactItem) {
      let contactHoverTimer;
      contactItem.addEventListener('mouseenter', function () {
        window.clearTimeout(contactHoverTimer);
        if (window.matchMedia('(min-width:641px) and (hover:hover) and (pointer:fine)').matches) contactItem.classList.add('open');
      });
      contactItem.addEventListener('mouseleave', function () {
        contactHoverTimer = window.setTimeout(function () {
          contactItem.classList.remove('open');
        }, 350);
      });
    }
    function closeOpenMenus() { if (!restoringCompactMenu && !header.classList.contains('compact-open')) header.querySelectorAll('.open').forEach(function (item) { item.classList.remove('open'); }); }
    document.addEventListener('click', closeOpenMenus);
    window.addEventListener('scroll', closeOpenMenus, { passive: true });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setCompactMenu(false); });
    window.addEventListener('resize', function () { if (!window.matchMedia('(max-width:640px)').matches && header.classList.contains('compact-open')) setCompactMenu(false); });
    window.addEventListener('pageshow', restoreCompactMenuState);
    restoreCompactMenuState();
    return;
  }
  // Remove an accidental standalone header row if one appears before the
  // real site header. This keeps the logo and StartWeb7 name together.
  document.querySelectorAll('body > .topbar-wrap').forEach(function (row) {
    if (document.querySelector('header.topbar .topbar-wrap')) row.remove();
  });
  // Every page must show the S7 mark next to the StartWeb7 name. Some older
  // page headers use `.brand img`, so restore that logo into the universal
  // header when the page-specific builder did not find it.
  const universalBrand = document.querySelector('.sw7-universal-brand');
  if (universalBrand && !universalBrand.querySelector('img')) {
    const logoSource = document.querySelector('.topbar .brand img, .brand img, .brand-logo img, header img.logo, img.logo');
    if (logoSource) {
      const restoredLogo = logoSource.cloneNode(true);
      restoredLogo.removeAttribute('class');
      restoredLogo.removeAttribute('style');
      universalBrand.insertBefore(restoredLogo, universalBrand.firstChild);
    }
  }
  if (/business-website\.html$/i.test(location.pathname)) {
    const duplicateWebsiteTitle = document.querySelector('.heroTitle .outline');
    if (duplicateWebsiteTitle) duplicateWebsiteTitle.remove();
  }
  const style = document.createElement('style');
  style.textContent = `
    body > .topbar-wrap{display:none!important}
    .nav{width:min(1120px,calc(100% - 48px))!important;height:78px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;margin:0 auto!important;padding:0!important}
    .sw7-nav-links{display:grid!important;grid-template-columns:repeat(6,minmax(72px,1fr))!important;align-items:center!important;gap:12px!important;width:min(660px,68vw)!important;margin-left:auto!important}
    .sw7-nav-links>a,.sw7-nav-links>.sw7-nav-item{margin:0!important;justify-content:center!important;text-align:center!important}
    .sw7-nav-links>a,.sw7-nav-item>a{color:#111!important;font:500 13px/1 Arial,Helvetica,sans-serif!important;text-decoration:none!important;white-space:nowrap!important}
    .brand-logo{display:inline-flex!important;align-items:center;gap:13px;width:auto!important;line-height:1!important;white-space:nowrap}
    .brand-logo img{width:112px!important;height:auto!important;flex:0 0 auto}
    .sw7-brand-name{font-size:17px;font-weight:900;letter-spacing:.04em;color:#111}
    .sw7-nav-item{position:relative;display:inline-flex;align-items:center;gap:5px}
    .sw7-nav-toggle{appearance:none;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:5px;line-height:1}
    .sw7-nav-toggle:after{content:'\\203A';font-size:16px}
    .sw7-nav-menu{position:absolute;z-index:9999;top:calc(100% + 14px);left:0;min-width:270px;padding:10px;background:#f4f3ef;color:#111;box-shadow:0 20px 50px rgba(0,0,0,.2);opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s ease;text-align:left}
    .sw7-nav-item:hover>.sw7-nav-menu,.sw7-nav-item:focus-within>.sw7-nav-menu,.sw7-nav-item.open>.sw7-nav-menu{opacity:1;visibility:visible;transform:none}
    .sw7-nav-menu a,.sw7-sub-head{display:flex!important;align-items:center;justify-content:space-between;width:100%;margin:0!important;padding:13px 14px!important;color:#111!important;text-decoration:none!important;font-size:12px!important;font-weight:800!important;letter-spacing:.04em;background:transparent;white-space:normal}
    .sw7-nav-menu a:hover,.sw7-nav-menu a:focus,.sw7-sub-head:hover{background:#fff}
    .sw7-sub{position:relative}
    .sw7-sub-head{border:0;cursor:pointer;font-family:inherit}
    .sw7-sub-head:after{content:'\\203A';font-size:18px}
    .sw7-website-group>.sw7-sub-head{color:#0784ff!important;border-left:4px solid #0784ff}
    .sw7-seo-group>.sw7-sub-head{color:#00a978!important;border-left:4px solid #00a978}
    .sw7-sub-menu{position:static;display:none;min-width:0;padding:0 0 6px 15px;background:#fff;color:#111;box-shadow:none;opacity:1;visibility:visible;transform:none}
    .sw7-website-group>.sw7-sub-menu{border-top:4px solid #0784ff}
    .sw7-seo-group>.sw7-sub-menu{border-top:4px solid #00a978}
    .sw7-website-group>.sw7-sub-menu a:hover,.sw7-website-group>.sw7-sub-menu a:focus{color:#0784ff!important}
    .sw7-seo-group>.sw7-sub-menu a:hover,.sw7-seo-group>.sw7-sub-menu a:focus{color:#00a978!important}
    .sw7-sub:hover>.sw7-sub-menu,.sw7-sub:focus-within>.sw7-sub-menu,.sw7-sub.open>.sw7-sub-menu{display:block}
    .sw7-contact-menu{position:absolute;z-index:9999;top:calc(100% + 14px);right:0;min-width:210px;padding:10px;background:#f4f3ef;color:#111;box-shadow:0 20px 50px rgba(0,0,0,.2);opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s ease;text-align:left}
    .sw7-nav-item:hover>.sw7-contact-menu,.sw7-nav-item:focus-within>.sw7-contact-menu,.sw7-nav-item.open>.sw7-contact-menu{opacity:1;visibility:visible;transform:none}
    .sw7-contact-menu a{display:block!important;width:100%;margin:0!important;padding:13px 14px!important;color:#111!important;text-decoration:none!important;font-size:12px!important;font-weight:800!important;letter-spacing:.04em;white-space:normal}
    .sw7-contact-menu a:hover,.sw7-contact-menu a:focus{background:#fff}
    .sw7-universal-copyright{display:block!important;width:100%!important;margin:0!important;padding:24px 20px!important;background:#111!important;color:#fff!important;text-align:center!important;font:700 12px/1.4 Arial,Helvetica,sans-serif!important;letter-spacing:.04em!important;text-transform:none!important}
    @media(max-width:820px){
      .nav{height:118px!important;display:block!important;padding:0!important;overflow:visible!important}
      .nav>.brand-logo{height:70px!important;width:max-content!important;margin:0 auto!important;justify-content:center!important}
      .sw7-nav-links{height:48px!important;width:100%!important;grid-template-columns:repeat(6,1fr)!important;gap:0!important;margin:0!important;padding:0 4px!important}
      .sw7-nav-links>a,.sw7-nav-links>.sw7-nav-item,.sw7-nav-links .sw7-nav-item>a{display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important}
      .sw7-nav-links>a,.sw7-nav-item>a{font:900 7px/1 Arial,Helvetica,sans-serif!important;text-transform:uppercase!important;letter-spacing:0!important;white-space:nowrap!important}
      .sw7-nav-links .sw7-down-arrow{display:inline-block!important;margin-left:2px!important;font-size:6px!important;line-height:1!important}
      .sw7-nav-links>.sw7-nav-item{width:100%!important;gap:0!important;overflow:visible!important}
      .sw7-nav-links{grid-template-columns:repeat(6,1fr)!important;width:100%!important;gap:0!important}
      .brand-logo img{width:88px!important}.sw7-brand-name{font-size:14px}
      .sw7-nav-menu{left:auto;right:0;min-width:min(300px,88vw)}
      .sw7-contact-menu{position:fixed;top:92px;right:12px;min-width:min(260px,calc(100vw - 24px))}
      .sw7-sub-menu{position:static;display:none;box-shadow:none;padding:0 0 6px 15px;opacity:1;visibility:visible;transform:none;background:#e9e7e0}
      .sw7-sub.open>.sw7-sub-menu{display:block}
    }
  `;
  sw7AppendPreparedStyle(style);
  const brandLogo = document.querySelector('.brand-logo');
  if (brandLogo && !brandLogo.querySelector('.sw7-brand-name')) {
    const brandName = document.createElement('span');
    brandName.className = 'sw7-brand-name';
    brandName.textContent = 'StartWeb7';
    brandLogo.appendChild(brandName);
  }
  const copyrightText = '© 2026 StartWeb7. All rights reserved.';
  const copyrightMatches = [...document.querySelectorAll('body *')].filter(function (element) {
    return element.children.length === 0 && /all rights reserved/i.test(element.textContent || '');
  });
  if (copyrightMatches.length) {
    copyrightMatches[0].textContent = copyrightText;
    copyrightMatches[0].classList.add('sw7-universal-copyright');
    copyrightMatches.slice(1).forEach(function (element) { element.style.display = 'none'; });
  } else {
    const copyright = document.createElement('div');
    copyright.className = 'sw7-universal-copyright';
    copyright.textContent = copyrightText;
    document.body.appendChild(copyright);
  }
  const existingCandidates = [...document.querySelectorAll('header nav a, header .nav a, body > .page > nav a, .topbar .service-nav a, .nav a')];
  const existingServiceLink = existingCandidates.find(a => a.textContent.trim().toLowerCase().startsWith('services'));
  if (!existingServiceLink || existingServiceLink.closest('.sw7-nav-item')) return;
  const navLinks = existingServiceLink.parentElement;
  navLinks.innerHTML = '<a href="/">Home</a><a href="about.html">About</a><a href="services.html">Services<span class="sw7-down-arrow" aria-hidden="true">▼</span></a><a href="reviews.html">Reviews</a><a href="contact.html">Contact<span class="sw7-down-arrow" aria-hidden="true">▼</span></a>';
  navLinks.classList.add('sw7-nav-links');
  const candidates = [...navLinks.querySelectorAll('a')];
  const serviceLink = candidates.find(a => a.textContent.trim().toLowerCase().startsWith('services'));
  const wrapper = document.createElement('div');
  wrapper.className = 'sw7-nav-item';
  serviceLink.parentNode.insertBefore(wrapper, serviceLink);
  wrapper.appendChild(serviceLink);
  const toggle = document.createElement('button');
  toggle.className = 'sw7-nav-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Open Services menu');
  toggle.setAttribute('aria-expanded', 'false');
  wrapper.appendChild(toggle);
  const menu = document.createElement('div');
  menu.className = 'sw7-nav-menu';
  menu.innerHTML = `
    <div class="sw7-sub sw7-website-group"><button class="sw7-sub-head" type="button">WEBSITE DESIGN<span class="sw7-down-arrow" aria-hidden="true">▼</span></button><div class="sw7-sub-menu"><a href="landing-page.html">LANDING PAGE</a><a href="business-website.html">BUSINESS WEBSITE</a><a href="seo-optimized-website.html">SEO-OPTIMIZED WEBSITE</a></div></div>
    <div class="sw7-sub sw7-seo-group"><button class="sw7-sub-head" type="button">SEO + AEO MANAGEMENT<span class="sw7-down-arrow" aria-hidden="true">▼</span></button><div class="sw7-sub-menu"><a href="local-seo-services.html">LOCAL SEO SERVICES</a><a href="essentials.html">ESSENTIALS</a><a href="competitive.html">COMPETITIVE</a><a href="dominance.html">DOMINANCE</a></div></div>
  `;
  wrapper.appendChild(menu);
  serviceLink.addEventListener('click', function (event) {
    if (window.matchMedia('(max-width:820px)').matches) {
      event.preventDefault();
      event.stopPropagation();
      wrapper.classList.toggle('open');
    }
  });
  toggle.addEventListener('click', function (event) { event.stopPropagation(); wrapper.classList.toggle('open'); toggle.setAttribute('aria-expanded', wrapper.classList.contains('open') ? 'true' : 'false'); });
  menu.querySelectorAll('.sw7-sub-head').forEach(button => { button.addEventListener('click', function (event) { event.stopPropagation(); button.parentElement.classList.toggle('open'); }); });
  const contactLink = candidates.find(a => a.textContent.trim().toLowerCase().startsWith('contact'));
  if (contactLink && !contactLink.closest('.sw7-contact-item')) {
    const contactWrapper = document.createElement('div');
    contactWrapper.className = 'sw7-nav-item sw7-contact-item';
    contactLink.parentNode.insertBefore(contactWrapper, contactLink);
    contactWrapper.appendChild(contactLink);
    const contactToggle = document.createElement('button');
    contactToggle.className = 'sw7-nav-toggle';
    contactToggle.type = 'button';
    contactToggle.setAttribute('aria-label', 'Open Contact menu');
    contactToggle.setAttribute('aria-expanded', 'false');
    contactWrapper.appendChild(contactToggle);
    const contactMenu = document.createElement('div');
    contactMenu.className = 'sw7-contact-menu';
    contactMenu.innerHTML = '<a href="support.html">24/7 SUPPORT</a><a href="careers.html">CONTRACTOR JOBS</a>';
    contactWrapper.appendChild(contactMenu);
    contactLink.addEventListener('click', function (event) {
      if (window.matchMedia('(max-width:820px)').matches) {
        event.preventDefault();
        event.stopPropagation();
        contactWrapper.classList.toggle('open');
      }
    });
    contactToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      contactWrapper.classList.toggle('open');
      contactToggle.setAttribute('aria-expanded', contactWrapper.classList.contains('open') ? 'true' : 'false');
    });
    document.addEventListener('click', function () {
      contactWrapper.classList.remove('open');
      contactToggle.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', () => { wrapper.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
  if (document.querySelector('.journey-demo')) {
    const industryActionStyles = document.createElement('link');
    industryActionStyles.rel = 'stylesheet';
    industryActionStyles.href = 'industry-live-actions.css';
    sw7AppendPreparedStyle(industryActionStyles);
    const industryDistinctStyles = document.createElement('link');
    industryDistinctStyles.rel = 'stylesheet';
    industryDistinctStyles.href = 'industry-distinct-visuals.css';
    sw7AppendPreparedStyle(industryDistinctStyles);
  }
})();

/* Visual tile dropdowns, shared by every page. */
(function () {
  const nav = document.querySelector('.sw7-clean-nav');
  if (!nav) return;
  /* This old visual scrollbar was still being made by an earlier menu layer. */
  document.querySelectorAll('.sw7-mobile-scroll-track').forEach(function (track) { track.remove(); });
  const tile = function (href, label, graphic) {
    return '<a class="sw7-visual-tile" href="' + href + '"><span class="sw7-visual-art" style="--sw7-menu-art:url(\'' + graphic + '\')"></span><span class="sw7-visual-label">' + label + '</span></a>';
  };
  nav.innerHTML = "<a href=\"/\">Home</a><a href=\"about.html\">About</a><div class=\"sw7-clean-item sw7-visual-dropdown\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Services</a><button class=\"sw7-visual-menu-toggle\" type=\"button\" aria-label=\"Open Services menu\" aria-expanded=\"false\">•••</button><div class=\"sw7-clean-menu sw7-visual-menu sw7-services-visual-menu\"><div class=\"sw7-visual-grid\"><a class=\"sw7-visual-tile\" href=\"services.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-overview-brochure-optimized.webp')\"></span><span class=\"sw7-visual-label\">VIEW ALL SERVICES</span></a><a class=\"sw7-visual-tile\" href=\"landing-page.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-phone-optimized.webp')\"></span><span class=\"sw7-visual-label\">LANDING PAGE</span></a><a class=\"sw7-visual-tile\" href=\"business-website.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-screen.png')\"></span><span class=\"sw7-visual-label\">BUSINESS WEBSITE</span></a><a class=\"sw7-visual-tile\" href=\"seo-optimized-website.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-search-results-optimized.webp')\"></span><span class=\"sw7-visual-label\">SEO OPTIMIZED WEBSITE</span></a><a class=\"sw7-visual-tile\" href=\"website-redesign.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-website-redesign-paintbrush-refresh.webp')\"></span><span class=\"sw7-visual-label\">WEBSITE REDESIGN</span></a><a class=\"sw7-visual-tile\" href=\"local-seo-services.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/resources/question-graphics/45.webp')\"></span><span class=\"sw7-visual-label\">LOCAL SEO SERVICES</span></a><a class=\"sw7-visual-tile\" href=\"essentials.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-bottle.png')\"></span><span class=\"sw7-visual-label\">SEO + AEO ESSENTIALS</span></a><a class=\"sw7-visual-tile\" href=\"competitive.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-trophy.png')\"></span><span class=\"sw7-visual-label\">SEO + AEO COMPETITIVE</span></a><a class=\"sw7-visual-tile\" href=\"dominance.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-rocket-optimized.webp')\"></span><span class=\"sw7-visual-label\">SEO + AEO DOMINANCE</span></a><a class=\"sw7-visual-tile\" href=\"social-media-management.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/resources/question-graphics/15.webp')\"></span><span class=\"sw7-visual-label\">SOCIAL MEDIA MANAGEMENT</span></a></div></div></div><div class=\"sw7-clean-item sw7-visual-dropdown\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Industry</a><button class=\"sw7-visual-menu-toggle\" type=\"button\" aria-label=\"Open Industries menu\" aria-expanded=\"false\">•••</button><div class=\"sw7-clean-menu sw7-visual-menu sw7-industries-visual-menu\"><div class=\"sw7-visual-grid\"><a class=\"sw7-visual-tile\" href=\"industries.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-overview-people-optimized.webp')\"></span><span class=\"sw7-visual-label\">VIEW ALL INDUSTRIES</span></a><a class=\"sw7-visual-tile\" href=\"lawyers.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/lawyers-icon.webp')\"></span><span class=\"sw7-visual-label\">LAWYERS</span></a><a class=\"sw7-visual-tile\" href=\"/industries/restaurants/\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-serving-tray.png')\"></span><span class=\"sw7-visual-label\">RESTAURANTS</span></a><a class=\"sw7-visual-tile\" href=\"real-estate-agents.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-house-optimized.webp')\"></span><span class=\"sw7-visual-label\">REAL ESTATE</span></a><a class=\"sw7-visual-tile\" href=\"collision-repair.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-repair-tool.png')\"></span><span class=\"sw7-visual-label\">COLLISION REPAIR</span></a><a class=\"sw7-visual-tile\" href=\"pool-construction.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-pool-full-optimized.webp')\"></span><span class=\"sw7-visual-label\">POOL CONSTRUCTION</span></a><a class=\"sw7-visual-tile\" href=\"general-contractors.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-construction-hardhat.webp')\"></span><span class=\"sw7-visual-label\">GENERAL CONTRACTORS</span></a><a class=\"sw7-visual-tile\" href=\"electricians.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/resources/question-graphics/48.webp')\"></span><span class=\"sw7-visual-label\">ELECTRICIANS</span></a><a class=\"sw7-visual-tile\" href=\"roofing-companies.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/resources/question-graphics/roofing-specific-20261027.png')\"></span><span class=\"sw7-visual-label\">ROOFING COMPANIES</span></a><a class=\"sw7-visual-tile\" href=\"commercial-cleaning.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-cleaning-cart.png')\"></span><span class=\"sw7-visual-label\">COMMERCIAL CLEANING</span></a><a class=\"sw7-visual-tile\" href=\"security-services.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-walkie-talkie-optimized.webp')\"></span><span class=\"sw7-visual-label\">SECURITY SERVICES</span></a><a class=\"sw7-visual-tile\" href=\"home-health-care.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-home-health.svg')\"></span><span class=\"sw7-visual-label\">HOME HEALTH CARE</span></a><a class=\"sw7-visual-tile\" href=\"/industries/fitness/\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/fitness/dumbbell.webp')\"></span><span class=\"sw7-visual-label\">Fitness</span></a><a class=\"sw7-visual-tile\" href=\"assisted-living.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-assisted-living-optimized.webp')\"></span><span class=\"sw7-visual-label\">ASSISTED LIVING</span></a><a class=\"sw7-visual-tile\" href=\"doctors.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/doctors-icon.webp')\"></span><span class=\"sw7-visual-label\">MEDICAL PRACTICES</span></a><a class=\"sw7-visual-tile\" href=\"dentists.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/dentists-icon.webp')\"></span><span class=\"sw7-visual-label\">DENTAL OFFICES</span></a><a class=\"sw7-visual-tile\" href=\"accounting-firms.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/accounting-firms-menu-color-20261109.webp')\"></span><span class=\"sw7-visual-label\">ACCOUNTING FIRMS</span></a><a class=\"sw7-visual-tile\" href=\"dermatology-practices.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/dermatology-practices-menu-color-20261109.webp')\"></span><span class=\"sw7-visual-label\">DERMATOLOGY PRACTICES</span></a><a class=\"sw7-visual-tile\" href=\"financial-advisors.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/financial-advisors-menu-color-20261109.webp')\"></span><span class=\"sw7-visual-label\">FINANCIAL ADVISORS</span></a><a class=\"sw7-visual-tile\" href=\"insurance-agencies.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/insurance-agencies-menu-color-20261109.webp')\"></span><span class=\"sw7-visual-label\">INSURANCE AGENCIES</span></a><a class=\"sw7-visual-tile\" href=\"plastic-surgery-practices.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/plastic-surgery-practices-menu-color-20261109.webp')\"></span><span class=\"sw7-visual-label\">PLASTIC SURGERY PRACTICES</span></a><a class=\"sw7-visual-tile\" href=\"interior-design.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/interior-design-icon-v2.png')\"></span><span class=\"sw7-visual-label\">INTERIOR DESIGN</span></a><a class=\"sw7-visual-tile\" href=\"ecommerce.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/ecommerce/cart.webp')\"></span><span class=\"sw7-visual-label\">E-Commerce</span></a><a class=\"sw7-visual-tile\" href=\"veterinary.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('assets/industries/veterinary-dog-icon.webp')\"></span><span class=\"sw7-visual-label\">VETERINARY</span></a></div></div></div><a href=\"pricing.html\">Pricing</a><div class=\"sw7-clean-item sw7-visual-dropdown sw7-resources-dropdown\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Business Growth</a><div class=\"sw7-clean-menu sw7-visual-menu sw7-resources-visual-menu\"><div class=\"sw7-visual-grid\"><a class=\"sw7-visual-tile\" href=\"resources-seo.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/seo.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">SEO</span></a><a class=\"sw7-visual-tile\" href=\"resources-ai-search.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/ai-search.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">AI SEARCH</span></a><a class=\"sw7-visual-tile\" href=\"resources-digital-marketing.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/digital-marketing.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">DIGITAL MARKETING</span></a><a class=\"sw7-visual-tile\" href=\"resources-paid-ads.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/paid-ads.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">PAID ADS</span></a><a class=\"sw7-visual-tile\" href=\"resources-websites.html\"><span class=\"sw7-visual-art\"><img class=\"sw7-menu-category-icon\" src=\"assets/resources/websites.webp\" alt=\"\" aria-hidden=\"true\" aria-hidden=\"true\" width=\"120\" height=\"110\" loading=\"lazy\" decoding=\"async\"/></span><span class=\"sw7-visual-label\">WEBSITES</span></a></div></div></div><a href=\"instant-audit.html\">Instant Audit</a><a href=\"blog.html\">Blog</a><a href=\"reviews.html\">Reviews</a><div class=\"sw7-clean-item sw7-visual-dropdown\"><a class=\"sw7-clean-trigger\" href=\"#\" role=\"button\" aria-expanded=\"false\">Contact</a><button class=\"sw7-visual-menu-toggle\" type=\"button\" aria-label=\"Open Contact menu\" aria-expanded=\"false\">•••</button><div class=\"sw7-clean-menu sw7-visual-menu sw7-contact-visual-menu\"><div class=\"sw7-visual-grid\"><a class=\"sw7-visual-tile\" href=\"contact.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-overview-telephone-optimized.webp')\"></span><span class=\"sw7-visual-label\">REACH OUT</span></a><a class=\"sw7-visual-tile\" href=\"nationwide.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-usa-flag.png')\"></span><span class=\"sw7-visual-label\">NATIONWIDE</span></a><a class=\"sw7-visual-tile\" href=\"working-with-us.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-handshake.webp')\"></span><span class=\"sw7-visual-label\">WORKING WITH US</span></a><a class=\"sw7-visual-tile\" href=\"support.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-24-hour-clock-optimized.webp')\"></span><span class=\"sw7-visual-label\">24/7 SUPPORT</span></a><a class=\"sw7-visual-tile\" href=\"careers.html\"><span class=\"sw7-visual-art\" style=\"--sw7-menu-art:url('menu-join-the-team-v2-optimized.webp')\"></span><span class=\"sw7-visual-label\">CONTRACTOR JOBS</span></a></div></div></div>";
  const style = document.createElement('style');
  style.textContent = `
    .sw7-visual-dropdown>.sw7-clean-menu{padding:16px!important;min-width:620px!important;background:#07101c!important;border:1px solid #233e5c!important;box-shadow:0 22px 58px rgba(0,0,0,.35)!important}.sw7-visual-dropdown:hover>.sw7-clean-menu,.sw7-visual-dropdown:focus-within>.sw7-clean-menu,.sw7-visual-dropdown.open>.sw7-clean-menu{opacity:1!important;visibility:visible!important;transform:none!important}.sw7-visual-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}.sw7-services-visual-menu .sw7-visual-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}.sw7-visual-tile{display:flex!important;min-height:154px!important;padding:13px!important;flex-direction:column!important;align-items:center!important;justify-content:space-between!important;background:#0d1d30!important;border:1px solid #294966!important;color:#fff!important;text-decoration:none!important;overflow:hidden!important;transition:border-color .24s ease,background .24s ease!important}.sw7-visual-tile:hover,.sw7-visual-tile:focus-visible{background:#102845!important;border-color:#0784ff!important;outline:none!important}.sw7-visual-art{display:block!important;width:100%!important;height:108px!important;background-position:center!important;background-size:contain!important;background-repeat:no-repeat!important;transition:transform 1.7s cubic-bezier(.2,.8,.2,1)!important}.sw7-visual-tile:hover .sw7-visual-art,.sw7-visual-tile:focus-visible .sw7-visual-art{transform:translateY(-5px) rotate(-2deg) scale(1.05)!important}.sw7-visual-label{display:block!important;width:100%!important;margin-top:5px!important;color:#fff!important;text-align:center!important;font:900 10px/1.15 Arial,sans-serif!important;letter-spacing:.08em!important}.sw7-contact-visual-menu{left:auto!important;right:0!important;min-width:500px!important}.sw7-contact-visual-menu .sw7-visual-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.sw7-contact-visual-menu .sw7-visual-tile{min-height:144px!important}@media(max-width:900px){.sw7-visual-dropdown>.sw7-clean-menu{position:static!important;min-width:0!important;width:100%!important;padding:12px!important;border:0!important;box-shadow:none!important;background:#091827!important}.sw7-visual-grid,.sw7-services-visual-menu .sw7-visual-grid,.sw7-contact-visual-menu .sw7-visual-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}.sw7-visual-tile{min-height:138px!important}.sw7-visual-art{height:94px!important}.sw7-visual-dropdown.open>.sw7-clean-menu{display:block!important}.sw7-visual-tile:active .sw7-visual-art{transform:translateY(-4px) rotate(-2deg) scale(1.05)!important}}
  `;
  sw7AppendPreparedStyle(style);
  nav.querySelectorAll('.sw7-visual-dropdown > .sw7-clean-trigger').forEach(function (trigger) {
    const oldArrow = trigger.querySelector('.sw7-down-arrow');
    if (oldArrow) oldArrow.remove();
    trigger.addEventListener('click', function (event) {
      if (window.matchMedia('(max-width:900px)').matches && event.target.closest('.sw7-visual-menu-toggle')) {
        event.preventDefault();
        event.stopPropagation();
        const item = trigger.parentElement;
        const isOpen = item.classList.contains('open');
        nav.querySelectorAll('.sw7-visual-dropdown.open').forEach(function (node) { node.classList.remove('open'); });
        if (!isOpen) item.classList.add('open');
      }
    });
  });
})();

/* Give the original resource articles the same reading-page sidebar as newer articles. */
(function () {
  var related = {
    'mojo-vs-vulcan7-real-estate-leads.html': [['google-maps-leads.html',"Google Maps Leads and Customer Contact"],['google-business-profile-vs-website.html',"Google Business Profile Compared With a Website"]],
    'ccc-one-vs-mitchell-collision-repair.html': [['google-maps-leads.html',"Google Maps Leads and Customer Contact"],['seo-vs-paid-ads.html',"SEO Compared With Paid Advertising"]]
  };
  var file = location.pathname.split('/').pop();
  if (!related[file] || document.querySelector('.briefing-page .article-aside')) return;
  var article = document.querySelector('.briefing-page .briefing-article');
  if (!article) return;
  var aside = document.createElement('aside');
  aside.className = 'article-aside';
  aside.innerHTML = '<strong>RELATED POSTS</strong>' + related[file].map(function (item) { return '<a href="' + item[0] + '">' + item[1] + '</a>'; }).join('') + '<a href="resources.html">All Business Growth</a>';
  article.insertAdjacentElement('afterend', aside);
})();

(function () {
  if (!document.querySelector('.article-body') || document.querySelector('.global-contact-block')) return;
  const footer = document.createElement('footer');
  footer.className = 'global-contact-block';
  /* The shared footer below supplies Call, Email, and Social. */
  const copyright = document.querySelector('.sw7-universal-copyright');
  if (copyright) copyright.parentNode.insertBefore(footer, copyright);
  else document.body.appendChild(footer);
})();



(function () {
  /* Use the same Call / Email / Social footer throughout the site. The home page
     already contains this version plus its separate AI chat, so it is left alone. */
  if (document.body && document.body.getAttribute('data-sw7-page') === 'home') return;
  var footerMarkup = '<div class="global-contact-wrap"><div class="contact-options sw7-global-footer-options"><a class="contact-option" href="tel:+17473811883"><span class="contact-label">CALL</span><strong>747-381-1883</strong></a><div class="contact-option email-option"><span class="contact-label">EMAIL</span><details class="email-contact-menu"><summary class="email-address-btn">desirae@startweb7.com</summary><div class="email-options"><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=desirae@startweb7.com" target="_blank" rel="noopener">GMAIL</a><a href="https://outlook.live.com/mail/0/deeplink/compose?to=desirae@startweb7.com" target="_blank" rel="noopener">OUTLOOK</a><button type="button" data-copy-email="desirae@startweb7.com">COPY EMAIL</button></div></details></div><div class="contact-option social-option"><span class="contact-label">SOCIAL</span><div class="sw7-global-social-links"><a href="https://www.instagram.com/startweb7_?stkn=MTl4ZnpmeWswNHo3Zg%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer">INSTAGRAM</a><a href="https://www.tiktok.com/@startweb7?_r=1&amp;_t=ZP-99kVDkkjaL1" target="_blank" rel="noopener noreferrer">TIKTOK</a><a href="https://www.facebook.com/profile.php?id=61594153382875" target="_blank" rel="noopener noreferrer">FACEBOOK</a></div></div></div></div>';
  var footers = document.querySelectorAll('.global-contact-block');
  if (!footers.length) {
    var newFooter = document.createElement('section');
    newFooter.className = 'global-contact-block';
    var rights = document.querySelector('.rights-footer');
    if (rights) rights.parentNode.insertBefore(newFooter, rights);
    else document.body.appendChild(newFooter);
    footers = [newFooter];
  }
  footers.forEach(function (footer) {
    footer.classList.add('sw7-global-footer');
    footer.innerHTML = footerMarkup;
  });
  var footerStyle = document.createElement('style');
  footerStyle.textContent = '.sw7-global-footer{text-align:center!important}.sw7-global-footer .sw7-global-footer-options{grid-template-columns:repeat(3,minmax(0,1fr));gap:34px;align-items:start}.sw7-global-footer .contact-option{align-items:center;text-align:center;gap:20px!important}.sw7-global-footer .contact-option strong,.sw7-global-footer .email-address-btn{justify-content:center!important;text-align:center!important;width:100%!important;min-height:48px!important;box-sizing:border-box!important;font-size:16px!important}.sw7-global-footer .email-address-btn{display:flex!important;align-items:center!important;justify-content:center!important;padding:12px 0!important}.sw7-global-footer .email-options{text-align:left}.sw7-global-social-links{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:nowrap;white-space:nowrap}.sw7-global-social-links a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 11px;border:1px solid #9fb3c8;color:#07101c;background:#fff;text-decoration:none;font:800 11px/1 Arial,Helvetica,sans-serif}.sw7-global-social-links a:hover,.sw7-global-social-links a:focus-visible{border-color:#0784ff;color:#0784ff}@media(max-width:700px){.sw7-global-footer .sw7-global-footer-options{grid-template-columns:1fr;gap:26px}}';
  sw7AppendPreparedStyle(footerStyle);
})();

(function () {
  /* Every customer CTA opens the existing HubSpot-connected chat. */
  if (document.body && document.body.getAttribute('data-sw7-page') === 'home') return;
  if (document.getElementById('homeContactChat')) return;
  var chatStyles = document.createElement('link');
  chatStyles.rel = 'stylesheet';
  chatStyles.href = 'homepage-contact-chat.css?v=12';
  sw7AppendPreparedStyle(chatStyles);
  var openButton = document.createElement('button');
  openButton.id = 'openHomeChat';
  openButton.type = 'button';
  openButton.hidden = true;
  openButton.setAttribute('aria-controls', 'homeContactChat');
  openButton.textContent = 'Grow Your Business';
  var chat = document.createElement('section');
  chat.className = 'sw7-home-chat';
  chat.id = 'homeContactChat';
  chat.hidden = true;
  chat.setAttribute('aria-label', 'StartWeb7 Form');
  chat.innerHTML = '<div class="sw7-home-chat-window"><div class="sw7-home-chat-header"><div class="sw7-home-chat-agent"><span class="sw7-home-chat-avatar"><img src="startweb7-logo.png" alt="StartWeb7"></span><span><strong>StartWeb7 Form</strong><small>Don’t worry, it will be quick.</small></span></div><button class="sw7-home-chat-reset" id="resetHomeChat" type="button">START OVER</button><button class="sw7-home-chat-close" id="closeHomeChat" type="button" aria-label="Close chat">×</button></div><div class="sw7-home-chat-messages" id="homeChatMessages" role="log" aria-live="polite"></div><div class="sw7-home-chat-choices" id="homeChatChoices" aria-label="Interest options"></div><form class="sw7-home-chat-composer" id="homeChatComposer" hidden><input id="homeChatInput" type="text" autocomplete="off" aria-label="Type your reply" placeholder="Type your reply…"><button class="sw7-home-chat-send" type="submit">SEND</button></form></div>';
  var rights = document.querySelector('.rights-footer');
  if (rights && rights.parentNode) {
    rights.parentNode.insertBefore(openButton, rights);
    rights.parentNode.insertBefore(chat, rights);
  } else {
    document.body.appendChild(openButton);
    document.body.appendChild(chat);
  }
  var chatScript = document.createElement('script');
  chatScript.src = 'startweb7-contact-chat-v2.js?v=20261221-redesign';
  document.body.appendChild(chatScript);
})();

(function () {
  /* The old scheduling links are retired: every site CTA now opens Form Fill. */
  document.querySelectorAll('a[href*="calendar.google.com/calendar/appointments"]:not([data-sw7-audit-zoom])').forEach(function (link) {
    link.href = '#homeContactChat';
    link.removeAttribute('target');
    link.removeAttribute('rel');
    link.setAttribute('data-open-home-chat', '');
    link.textContent = 'Grow Your Business';
  });
})();

(function () {
  /* Every legacy contact/form CTA opens the shared AI chat. */
  document.querySelectorAll('a[href="#contact"], a[href="#form-fill"]').forEach(function (link) {
    link.href = '#homeContactChat';
    link.setAttribute('data-open-home-chat', '');
  });
})();

(function () {
  /* Make the collision-repair preview request button interactive too. */
  var request = document.querySelector('.autobody-estimate button');
  var confirmation = document.querySelector('.autobody-confirm');
  if (!request || !confirmation) return;
  request.type = 'button';
  request.addEventListener('click', function () {
    confirmation.textContent = '✓ ESTIMATE REQUEST RECEIVED';
    confirmation.style.opacity = '1';
    confirmation.style.transform = 'none';
    request.textContent = 'REQUEST RECEIVED';
    request.disabled = true;
  });
})();

(function () {
  const emailButton = document.getElementById('openEmailOptions');
  const emailOptions = document.getElementById('emailOptions');
  if (!emailButton || !emailOptions) return;
  emailOptions.classList.remove('open');
  emailOptions.setAttribute('aria-hidden', 'true');
  emailButton.setAttribute('aria-expanded', emailOptions.classList.contains('open') ? 'true' : 'false');
  emailButton.addEventListener('click', function () {
    const open = emailOptions.classList.toggle('open');
    emailOptions.setAttribute('aria-hidden', open ? 'false' : 'true');
    emailButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (event) {
    window.setTimeout(function () {
      const emailArea = emailButton.closest('.email-option') || emailButton.parentElement;
      if (emailArea && emailArea.contains(event.target)) {
        emailButton.setAttribute('aria-expanded', emailOptions.classList.contains('open') ? 'true' : 'false');
        return;
      }
      emailOptions.classList.remove('open');
      emailOptions.setAttribute('aria-hidden', 'true');
      emailButton.setAttribute('aria-expanded', 'false');
    }, 0);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    emailOptions.classList.remove('open');
    emailOptions.setAttribute('aria-hidden', 'true');
    emailButton.setAttribute('aria-expanded', 'false');
  });
})();

(function () {
  document.addEventListener('click', function (event) {
    document.querySelectorAll('.email-contact-menu[open]').forEach(function (menu) {
      if (!menu.contains(event.target)) menu.removeAttribute('open');
    });
  });
})();

(function () {
  document.addEventListener('click', function (event) {
    const copyButton = event.target.closest('[data-copy-email]');
    if (!copyButton) return;
    const email = copyButton.getAttribute('data-copy-email');
    if (!email) return;
    navigator.clipboard.writeText(email).then(function () {
      copyButton.textContent = 'COPIED';
      window.setTimeout(function () { copyButton.textContent = 'COPY EMAIL'; }, 1400);
    }).catch(function () {
      copyButton.textContent = email;
    });
  });
})();





/* Final mobile layout pass: remove desktop-sized blank chapters and keep demos readable. */
(function () {
  const style = document.createElement('style');
  style.textContent = `
  .sw7-universal-brand .sw7-brand-copy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:4px!important}
  .sw7-universal-brand .sw7-brand-name{font:900 17px/1 Arial,sans-serif!important;letter-spacing:.04em!important}
  .sw7-universal-brand .sw7-brand-slogan{font:700 10px/1 Arial,sans-serif!important;letter-spacing:.01em!important;color:#4f5964!important}
  @media(min-width:901px){.sw7-universal-brand{min-width:270px!important}.sw7-clean-nav{margin-left:clamp(18px,3vw,54px)!important}}
  @media(max-width:900px){.sw7-universal-brand .sw7-brand-name{font-size:14px!important}.sw7-universal-brand .sw7-brand-slogan{font-size:9px!important}}
  @media(max-width:640px){.sw7-universal-brand{gap:7px!important}.sw7-universal-brand .sw7-brand-copy{gap:3px!important}.sw7-universal-brand .sw7-brand-slogan{font-size:12px!important}}
  @media(min-width:1000px){
    .belief,.purpose,.closing,
    .support-intro,.support-details,.support-close,
    .home-service,.content-section,.essentials-close{
      grid-template-columns:minmax(0,620px) minmax(0,620px)!important;
      column-gap:clamp(70px,5.75vw,110px)!important;
      padding-left:max(7vw,calc((100vw - 1350px)/2))!important;
      padding-right:max(7vw,calc((100vw - 1350px)/2))!important;
    }
    .home-service.seo .home-service-label{
      font-size:clamp(52px,5vw,82px)!important;
    }
  }
  @media(max-width:850px){
    .content-section,.intro,.split-section,.build,.optimized-intro,.benefits,.bottom-line{height:auto!important;min-height:0!important}
    .content-section,.intro{padding-top:58px!important;padding-bottom:58px!important}
    .build{padding-top:54px!important;padding-bottom:58px!important;overflow:hidden!important}
    section[class*="section"],section.intro,section.build,section.optimized-intro,section.benefits,section.bottom-line,section.home-service{min-height:0!important;height:auto!important}
    section[class*="section"],section.intro,section.build,section.home-service{padding-top:32px!important;padding-bottom:32px!important}
    .analysis-note{display:none!important}
    .sw7-page-index .home-service-label{font-size:clamp(30px,8.5vw,34px)!important;line-height:.95!important;letter-spacing:-.04em!important;white-space:nowrap!important}
    .sw7-page-index .home-service.seo .home-service-label{font-size:clamp(29px,8.25vw,33px)!important;white-space:normal!important}
    .growth-hero{height:calc(100svh - 132px)!important;min-height:560px!important;padding:0!important;overflow:hidden!important}
    .growth-stage{height:100%!important;min-height:0!important;margin:0!important}
    .growth-main-title{top:5%!important;font-size:clamp(43px,13vw,54px)!important}
    .growth-title{top:auto!important;bottom:auto!important;max-width:48%!important;transform:none!important;font-size:clamp(22px,6.7vw,28px)!important;line-height:.9!important;white-space:normal!important}
    .growth-title.left{left:5%!important;top:25%!important}
    .growth-title.right{right:5%!important;top:69%!important;text-align:right!important}
    .growth-map{left:50%!important;top:53%!important;width:92%!important;max-height:245px!important;transform:translate(-50%,-50%)!important}
    .growth-message{bottom:4%!important;font-size:8px!important;padding:8px 10px!important}
  }`;
  sw7AppendPreparedStyle(style);
  document.querySelectorAll('.analysis-note').forEach(function (note) { note.remove(); });
})();

/* Final visual-menu and footer pass, placed last so it also wins on mobile. */
(function () {
  let footer = document.querySelector('.rights-footer');
  if (!footer) {
    footer = document.createElement('div');
    footer.className = 'rights-footer';
    const contactFooter = document.querySelector('.global-contact-block');
    if (contactFooter) contactFooter.insertAdjacentElement('afterend', footer);
  }
  if (footer) {
    footer.innerHTML = '<nav class="sw7-footer-links" aria-label="Footer"><a href="services.html">Services</a><a href="industries.html">Industries</a><a href="/nationwide.html">Locations</a><a href="resources.html">Business Growth</a><a href="instant-audit.html">Instant Audit</a><a href="blog.html">Blog</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact</a><a href="support.html">24/7 Support</a></nav><span class="sw7-footer-legal"><span>© 2026 StartWeb7.</span><span class="sw7-footer-rights">All Rights Reserved.</span></span>';
  }
  const style = document.createElement('style');
  style.textContent = `
    .rights-footer{display:flex!important;flex-direction:column!important;gap:16px!important}.sw7-footer-links{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:18px!important}.sw7-footer-links a{color:#fff!important;text-decoration:none!important;font:800 11px/1 Arial,sans-serif!important;letter-spacing:.08em!important}.sw7-footer-links a:hover,.sw7-footer-links a:focus-visible{color:#75b8ff!important;outline:none!important}.sw7-footer-legal{display:inline-flex!important;align-items:baseline!important;justify-content:center!important;gap:16px!important;flex-wrap:wrap!important}
    @media(max-width:640px){.sw7-visual-dropdown>.sw7-clean-menu{padding:12px!important;background:#091827!important}.sw7-visual-grid,.sw7-services-visual-menu .sw7-visual-grid,.sw7-contact-visual-menu .sw7-visual-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}.sw7-visual-tile{display:flex!important;min-height:138px!important;padding:11px!important;flex-direction:column!important;align-items:center!important;justify-content:space-between!important;background:#0d1d30!important;border:1px solid #294966!important}.sw7-visual-art{display:block!important;height:94px!important;width:100%!important;background-position:center!important;background-size:contain!important;background-repeat:no-repeat!important}.sw7-visual-label{display:block!important;color:#fff!important;text-align:center!important;font:900 9px/1.15 Arial,sans-serif!important;letter-spacing:.05em!important}.sw7-visual-dropdown.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important}.sw7-visual-dropdown.open>.sw7-clean-menu .sw7-visual-grid{display:grid!important}}@media(max-width:1180px){.sw7-footer-links{gap:12px!important}}
  `;
  sw7AppendPreparedStyle(style);
  const mobileDrawerStyle = document.createElement('style');
  mobileDrawerStyle.textContent = '@media(max-width:640px){.sw7-clean-nav{left:0!important;right:0!important;width:100%!important;max-width:none!important;padding:82px 24px 24px!important}}';
  sw7AppendPreparedStyle(mobileDrawerStyle);
})();

/* Page-specific hero and CTA corrections. */
(function () {
  const page = window.location.pathname.split('/').pop().toLowerCase();
  if (page === 'security-services.html') {
    const securityVideo = document.querySelector('.sw7-new-hero video');
    if (securityVideo) securityVideo.style.objectPosition = 'center top';
  }
  if (page === 'working-with-us.html') {
    const nationwideCTA = document.querySelector('.sw7-new-hero .sw7-new-cta');
    if (nationwideCTA) {
      nationwideCTA.href = '#homeContactChat';
      nationwideCTA.setAttribute('data-open-home-chat', '');
    }
  }
})();

/* Final menu usability and graphic fit pass. */
(function () {
  const nav = document.querySelector('.sw7-clean-nav');
  if (!nav) return;
  const graphics = {
    'LANDING PAGE': 'menu-phone-optimized.webp',
    'BUSINESS WEBSITE': 'menu-screen.png',
    'SEO OPTIMIZED WEBSITE': 'menu-search-results-optimized.webp',
    'REAL ESTATE': 'menu-house-optimized.webp',
    'POOL CONSTRUCTION': 'menu-pool-full-optimized.webp',
    'SECURITY SERVICES': 'menu-walkie-talkie-optimized.webp',
    '24/7 SUPPORT': 'menu-24-hour-clock-optimized.webp'
  };
  nav.querySelectorAll('.sw7-visual-tile').forEach(function (tile) {
    const label = tile.querySelector('.sw7-visual-label');
    const art = tile.querySelector('.sw7-visual-art');
    const image = label && graphics[label.textContent.trim()];
    if (art && image) art.style.backgroundImage = "url('" + image + "')";
  });
  nav.querySelectorAll('.sw7-visual-dropdown > .sw7-clean-trigger').forEach(function (trigger) {
    const menu = trigger.parentElement.querySelector('.sw7-clean-menu');
    const showFromTop = function () {
      if (menu) menu.scrollTop = 0;
    };
    /* Never reopen a dropdown partway down, the first graphic must be visible. */
    trigger.addEventListener('mouseenter', showFromTop);
    trigger.addEventListener('focus', showFromTop);
  });
  /* One reliable handler for the compact three-dot controls.  The word link
     remains a normal page link, the dots alone open the visual choices. */
  nav.addEventListener('click', function (event) {
    const toggle = event.target.closest('.sw7-visual-menu-toggle');
    if (!toggle || !nav.contains(toggle) || !window.matchMedia('(max-width:640px)').matches) return;
    event.preventDefault();
    event.stopPropagation();
    const item = toggle.closest('.sw7-visual-dropdown');
    if (!item) return;
    const menu = item.querySelector(':scope > .sw7-clean-menu');
    if (menu) menu.scrollTop = 0;
    const opens = !item.classList.contains('open');
    nav.querySelectorAll('.sw7-visual-dropdown.open').forEach(function (other) {
      other.classList.remove('open');
      const otherToggle = other.querySelector('.sw7-visual-menu-toggle');
      if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
    });
    item.classList.toggle('open', opens);
    toggle.setAttribute('aria-expanded', String(opens));
  });
  const style = document.createElement('style');
  style.textContent = `
    /* Every dropdown is one straight vertical sequence of graphic rows. */
    .sw7-mobile-scroll-track{display:none!important}.sw7-visual-dropdown>.sw7-clean-menu{top:92px!important;min-width:390px!important;max-height:calc(100dvh - 106px)!important;padding:14px!important;overflow-y:auto!important}.sw7-visual-grid,.sw7-services-visual-menu .sw7-visual-grid,.sw7-contact-visual-menu .sw7-visual-grid{display:flex!important;flex-direction:column!important;gap:10px!important}.sw7-visual-art{width:86px!important;height:72px!important;background-size:contain!important;background-position:center!important;overflow:visible!important}.sw7-visual-tile,.sw7-contact-visual-menu .sw7-visual-tile{display:grid!important;grid-template-columns:86px minmax(0,1fr)!important;gap:14px!important;align-items:center!important;justify-content:start!important;min-height:92px!important;padding:9px 16px!important;overflow:visible!important;border-bottom:1px solid #294966!important}.sw7-visual-tile:hover,.sw7-visual-tile:focus-visible,.sw7-clean-menu .sw7-visual-tile:hover,.sw7-clean-menu .sw7-visual-tile:focus-visible{background:#102845!important;color:#fff!important}.sw7-visual-label{width:auto!important;margin:0!important;color:#fff!important;text-align:left!important;font-size:11px!important;line-height:1.2!important}.sw7-clean-menu .sw7-visual-tile:hover .sw7-visual-label,.sw7-clean-menu .sw7-visual-tile:focus-visible .sw7-visual-label{color:#fff!important}.sw7-visual-menu-toggle{display:none!important}.sw7-contact-visual-menu{left:0!important;right:auto!important}.sw7-contact-visual-menu .sw7-visual-tile{display:flex!important;min-height:108px!important;padding:12px 16px!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important}.sw7-contact-visual-menu .sw7-visual-art{background-position:center!important}.sw7-contact-visual-menu .sw7-visual-label{text-align:center!important}
    /* On desktop, every visual menu is the same width as its own tab and drops straight down from it. */
    @media(min-width:1101px){.sw7-visual-dropdown>.sw7-clean-menu{top:100%!important;left:0!important;right:auto!important;width:100%!important;min-width:0!important;max-width:100%!important;padding:8px!important;box-sizing:border-box!important;transform:translateY(8px)!important}.sw7-visual-dropdown:hover>.sw7-clean-menu,.sw7-visual-dropdown:focus-within>.sw7-clean-menu,.sw7-visual-dropdown.open>.sw7-clean-menu{transform:none!important}.sw7-visual-tile,.sw7-contact-visual-menu .sw7-visual-tile{display:flex!important;grid-template-columns:none!important;min-height:126px!important;padding:11px 8px!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;box-sizing:border-box!important}.sw7-visual-art{width:86px!important;height:72px!important;background-position:center!important;background-size:contain!important}.sw7-visual-label,.sw7-contact-visual-menu .sw7-visual-label{width:100%!important;margin:0!important;text-align:center!important;font-size:9px!important;line-height:1.15!important;white-space:normal!important}}
    /* Compact widths use one vertical list, never the desktop tile grid. */
    @media(max-width:1100px){.sw7-clean-trigger{padding-right:0!important}.sw7-visual-menu-toggle{display:none!important}.sw7-visual-dropdown.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important}.sw7-visual-dropdown.open>.sw7-clean-menu .sw7-visual-grid{display:flex!important;flex-direction:column!important;gap:10px!important}}
    /* Mobile-only menu dots, the word opens its page and the dots open its choices. */
    @media(max-width:640px){.sw7-visual-dropdown>.sw7-clean-trigger{padding-right:48px!important}.sw7-visual-dropdown>.sw7-visual-menu-toggle{position:absolute!important;z-index:2!important;top:50%!important;right:8px!important;display:inline-flex!important;width:32px!important;height:30px!important;margin:0!important;padding:0!important;align-items:center!important;justify-content:center!important;border:1px solid #0784ff!important;background:#07101c!important;color:#0784ff!important;font:900 13px/1 Arial,sans-serif!important;letter-spacing:2px!important;box-sizing:border-box!important;cursor:pointer!important;transform:translateY(-50%)!important}.sw7-visual-dropdown>.sw7-visual-menu-toggle:hover,.sw7-visual-dropdown>.sw7-visual-menu-toggle:focus-visible,.sw7-visual-dropdown.open>.sw7-visual-menu-toggle{border-color:#0784ff!important;background:#0784ff!important;color:#07101c!important;outline:none!important}}
    @media(min-width:641px){.sw7-visual-menu-toggle{display:none!important}.sw7-visual-dropdown>.sw7-clean-trigger{padding-right:0!important}}
    @media(min-width:641px) and (max-width:640px){.sw7-universal-header,.sw7-clean-nav{overflow:visible!important}.sw7-visual-dropdown>.sw7-clean-menu{position:fixed!important;z-index:2147483010!important;top:77px!important;left:16px!important;right:16px!important;width:auto!important;min-width:0!important;max-height:calc(100dvh - 77px)!important;margin:0!important;overflow-y:auto!important;padding:14px!important;background:#07101c!important;border:1px solid #233e5c!important;box-shadow:0 22px 58px rgba(0,0,0,.35)!important}.sw7-visual-dropdown.open>.sw7-clean-menu{display:block!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important}}
    @media(max-width:640px){.sw7-visual-dropdown>.sw7-clean-menu{position:static!important;width:100%!important;max-height:none!important;padding:12px!important;overflow:visible!important}.sw7-visual-dropdown>.sw7-visual-menu-toggle{top:12px!important;right:10px!important;transform:none!important}.sw7-visual-tile,.sw7-contact-visual-menu .sw7-visual-tile{display:flex!important;grid-template-columns:none!important;min-height:98px!important;padding:10px 12px!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important}.sw7-visual-art{width:74px!important;height:62px!important;margin:0 auto!important;background-position:center!important}.sw7-visual-label,.sw7-contact-visual-menu .sw7-visual-label{width:100%!important;margin:0!important;text-align:center!important}}
    /* Mobile dropdown graphics and their labels share the exact same center. */
    @media(max-width:640px){.sw7-visual-dropdown>.sw7-clean-menu{box-sizing:border-box!important;padding:12px!important}.sw7-visual-menu .sw7-visual-grid,.sw7-services-visual-menu .sw7-visual-grid,.sw7-industries-visual-menu .sw7-visual-grid,.sw7-contact-visual-menu .sw7-visual-grid{display:flex!important;flex-direction:column!important;align-items:stretch!important;width:100%!important;margin:0!important;padding:0!important}.sw7-visual-menu .sw7-visual-tile,.sw7-contact-visual-menu .sw7-visual-tile{display:grid!important;grid-template-columns:1fr!important;place-items:center!important;width:100%!important;box-sizing:border-box!important;text-align:center!important}.sw7-visual-menu .sw7-visual-art,.sw7-contact-visual-menu .sw7-visual-art{align-self:center!important;justify-self:center!important;margin:0 auto!important}.sw7-visual-menu .sw7-visual-label,.sw7-contact-visual-menu .sw7-visual-label{align-self:center!important;justify-self:center!important;width:100%!important;margin:0!important;text-align:center!important}}
  `;
  sw7AppendPreparedStyle(style);
})();

/* The drawer scrolls as a unit, with each visual menu directly beneath its trigger. */
(function () {
  const style = document.createElement('style');
  style.textContent = `
    @media(max-width:640px){
      #sw7-main-navigation.sw7-clean-nav{
        display:block!important;
        height:100vh!important;
        height:100dvh!important;
        padding:0!important;
        background:#fff!important;
        border-top:82px solid #fff!important;
        overflow-x:hidden!important;
        overflow-y:auto!important;
        overflow-anchor:none;
        overscroll-behavior:contain;
        touch-action:pan-y;
      }
      #sw7-main-navigation.sw7-clean-nav::after{
        content:none!important;
      }
      #sw7-main-navigation.sw7-clean-nav>.sw7-clean-item{
        display:block!important;
        height:auto!important;
      }
      #sw7-main-navigation.sw7-clean-nav>.sw7-visual-dropdown>.sw7-clean-menu{
        position:static!important;
        height:auto!important;
        max-height:none!important;
        overflow:visible!important;
      }
      #sw7-main-navigation.sw7-clean-nav>.sw7-visual-dropdown:not(.open)>.sw7-clean-menu{
        display:none!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>a,
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-clean-item{
        background:#fff!important;
        border-bottom-color:#e4e9ef!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>a,
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-clean-item>.sw7-clean-trigger{
        padding-inline:24px!important;
        color:#111!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-visual-dropdown.open>.sw7-clean-trigger{
        background:#f4f7fb!important;
        color:#006ff1!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-visual-dropdown>.sw7-clean-trigger{
        padding-right:72px!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-visual-dropdown>.sw7-visual-menu-toggle{
        right:24px!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open)>.sw7-visual-dropdown.open>.sw7-clean-menu{
        width:100%!important;
        margin:0!important;
        padding:0 24px 28px!important;
        box-sizing:border-box!important;
        background:#07101c!important;
      }
      /* The new edge-to-edge panel has one true center. */
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open) .sw7-visual-grid{
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
        width:100%!important;
        margin:0!important;
        padding:0!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open) .sw7-visual-tile{
        display:grid!important;
        grid-template-columns:1fr!important;
        place-items:center!important;
        width:100%!important;
        box-sizing:border-box!important;
        text-align:center!important;
      }
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open) .sw7-visual-art,
      .sw7-universal-header.compact-open .sw7-clean-nav:has(.sw7-visual-dropdown.open) .sw7-visual-label{
        align-self:center!important;
        justify-self:center!important;
        margin-inline:auto!important;
        text-align:center!important;
      }
    }
    @media(max-width:640px){
      .sw7-visual-menu .sw7-visual-tile .sw7-visual-art{width:120px!important;height:110px!important;background-size:contain!important}
      .sw7-visual-menu .sw7-visual-tile{min-height:158px!important;gap:10px!important}
    }
  `;
  sw7AppendPreparedStyle(style);
})();

/* The head-level gate hides each page's legacy menu until this one shared
   navigation has been built. Removing it here prevents the old-menu flash
   during page changes without changing the final menu design. */
if (!document.querySelector('link[data-sw7-single-column]')) {
  const singleColumnStyles = document.createElement('link');
  singleColumnStyles.rel = 'stylesheet';
  singleColumnStyles.href = 'sitewide-single-column.css?v=13';
  singleColumnStyles.setAttribute('data-sw7-single-column', '');
  sw7AppendPreparedStyle(singleColumnStyles);
}
if (!document.querySelector('script[data-sw7-redesign]')) {
  const redesignScript = document.createElement('script');
  redesignScript.src = 'startweb7-redesign.js?v=10';
  redesignScript.defer = true;
  redesignScript.setAttribute('data-sw7-redesign', '');
  sw7AppendPreparedStyle(redesignScript);
}

/* Overview links live inside menus; category titles only open menus. */
(function(){
 const nav=document.querySelector('.sw7-clean-nav'); if(!nav)return;
 const items=Array.from(nav.querySelectorAll('.sw7-visual-dropdown'));
 const desktop=()=>matchMedia('(min-width:641px) and (hover:hover) and (pointer:fine)').matches;
 let hoverBlocked=true,lastPointer=null;
 const wideMenu = matchMedia('(min-width:641px)');
 const place = item => {
  if (!wideMenu.matches) return;
  const menu = item.querySelector('.sw7-clean-menu');
  const grid = menu.querySelector('.sw7-visual-grid');
  const industryCount = nav.querySelector('.sw7-industries-visual-menu .sw7-visual-grid').children.length;
  const trigger = item.getBoundingClientRect();
  const viewport = window.visualViewport;
  const screenLeft = viewport?.offsetLeft || 0;
  const screenTop = viewport?.offsetTop || 0;
  const screenWidth = Math.min(document.documentElement.clientWidth, viewport?.width || innerWidth);
  const screenBottom = screenTop + Math.min(innerHeight, viewport?.height || innerHeight);
  const inset = 8;
  const top = Math.max(trigger.bottom, screenTop + inset);
  const availableWidth = Math.max(0, screenWidth - 2 * inset);
  const availableHeight = Math.max(0, screenBottom - top - inset);
  const labels = [...nav.querySelectorAll('.sw7-visual-label')];
  const sample = getComputedStyle(labels[0]);
  const measure = document.createElement('canvas').getContext('2d');
  const font = screenWidth < 800 ? 11 : 12;
  measure.font = `${sample.fontWeight} ${font}px ${sample.fontFamily}`;
  const textWidth = text => measure.measureText(text).width + text.length * font * .04;
  const words = labels.map(label => label.textContent.trim().split(/\s+/));
  const minimumTile = Math.ceil(Math.max(...words.flat().map(textWidth))) + 14;

  const sizing = height => {
   const gap = height >= 480 ? 10 : 7;
   const padding = height >= 480 ? 12 : 8;
   const tilePadding = height >= 480 ? 8 : 5;
   const labelGap = height >= 480 ? 7 : 5;
   const frame = padding * 2 + 2;
   let best;
   for (let columns = 1; columns <= industryCount; columns++) {
    const tile = Math.min(148, Math.floor((availableWidth - frame - gap * (columns - 1)) / columns));
    if (tile < minimumTile) break;
    const rows = Math.ceil(industryCount / columns);
    const lines = Math.max(...words.map(label => {
     let line = '', count = 1;
     for (const word of label) {
      const next = line ? line + ' ' + word : word;
      if (textWidth(next) > tile - 14) { count++; line = word; }
      else line = next;
     }
     return count;
    }));
    const textHeight = Math.ceil(lines * font * 1.2);
    const decoration = 2 * tilePadding + labelGap + textHeight + 3;
    const rowRoom = Math.floor((height - frame - gap * (rows - 1)) / rows);
    const art = Math.min(106, tile - 12, rowRoom - decoration);
    if (!best || art > best.art) {
     best = {columns, tile, art, row: art + decoration, gap, padding, tilePadding, labelGap};
    }
   }
   return best;
  };

  const desktopColumns = Math.ceil(industryCount / Math.ceil(industryCount / Math.max(1, Math.floor(
   (availableWidth - 26 - 17 + 10) / 158
  ))));
  const desktopRows = Math.ceil(industryCount / desktopColumns);
  const preserveDesktop = screenWidth >= 1500 && availableHeight >= 640 &&
   26 + desktopRows * 174 + (desktopRows - 1) * 10 <= availableHeight;
  let height = availableHeight;
  let menuTop = top;
  let size = preserveDesktop
   ? {columns: desktopColumns, tile: 148, art: 106, row: 174, gap: 10, padding: 12, tilePadding: 8, labelGap: 7}
   : sizing(height);
  if (!preserveDesktop && size.art < 28) {
   height = screenBottom - screenTop - 2 * inset;
   menuTop = screenTop + inset;
   size = sizing(height);
  }
  const columns = Math.min(size.columns, grid.children.length);
  const width = 2 * size.padding + 2 + columns * size.tile + (columns - 1) * size.gap;
  const preferred = (trigger.left + trigger.right - width) / 2;
  const left = Math.max(screenLeft + inset, Math.min(preferred, screenLeft + screenWidth - inset - width));
  menu.toggleAttribute('data-sw7-fitted-menu', !preserveDesktop);
  menu.style.setProperty('--sw7-menu-top', menuTop + 'px');
  menu.style.setProperty('--sw7-menu-left', left + 'px');
  menu.style.setProperty('--sw7-menu-height', height + 'px');
  menu.style.setProperty('--sw7-menu-width', width + 'px');
  menu.style.setProperty('--sw7-menu-columns', columns);
  // Keep Fitness directly below Home Health Care as the dropdown reflows.
  if (menu.classList.contains('sw7-industries-visual-menu')) {
   const homeHealth = grid.querySelector('a[href$="home-health-care.html"]');
   const fitness = grid.querySelector('a[href*="/industries/fitness/"]');
   const index = Array.from(grid.children).indexOf(homeHealth);
   if (fitness && index >= 0) {
    fitness.style.gridColumn = String(index % columns + 1);
    fitness.style.gridRow = String(Math.floor(index / columns) + 2);
   }
  }
  menu.style.setProperty('--sw7-menu-tile-width', size.tile + 'px');
  menu.style.setProperty('--sw7-menu-row-height', size.row + 'px');
  menu.style.setProperty('--sw7-menu-gap', size.gap + 'px');
  menu.style.setProperty('--sw7-menu-padding', size.padding + 'px');
  menu.style.setProperty('--sw7-menu-tile-padding', size.tilePadding + 'px');
  menu.style.setProperty('--sw7-menu-label-gap', size.labelGap + 'px');
  menu.style.setProperty('--sw7-menu-art-height', size.art + 'px');
  menu.style.setProperty('--sw7-menu-label-size', font + 'px');
 };

 const setOpen=(item,open)=>{
  item.classList.toggle('open',open);
  item.querySelector('.sw7-clean-trigger').setAttribute('aria-expanded',String(open));
  if(open)place(item);
 };
 const closeAll=()=>items.forEach(item=>setOpen(item,false));
 items.forEach((item,index)=>{
  const trigger=item.querySelector('.sw7-clean-trigger');
  const menu=item.querySelector('.sw7-clean-menu');
  menu.id='sw7-category-menu-'+index; trigger.setAttribute('aria-controls',menu.id);
  trigger.textContent=trigger.textContent.trim();
  let timer;
  trigger.addEventListener('click',event=>{
   event.preventDefault();event.stopImmediatePropagation();clearTimeout(timer);
   const opens=trigger.getAttribute('aria-expanded')!=='true';closeAll();setOpen(item,opens);
   if(!opens)return;
   menu.scrollTop=0;
   if(matchMedia('(max-width:640px)').matches){
    const drawer=nav.getBoundingClientRect();
    const top=drawer.top+nav.clientTop;
    const triggerTop=trigger.getBoundingClientRect().top;
    const firstTile=menu.querySelector('.sw7-visual-tile');
    if(triggerTop<top||firstTile.getBoundingClientRect().bottom>drawer.bottom){
     nav.scrollTop+=triggerTop-top;
    }
   }
  },true);
  trigger.addEventListener('keydown',event=>{
   if(event.key===' '){event.preventDefault();trigger.click();}
   if(event.key==='ArrowDown'){event.preventDefault();closeAll();setOpen(item,true);menu.querySelector('a').focus();}
  });
  item.addEventListener('mouseenter',()=>{if(desktop()&&!hoverBlocked){clearTimeout(timer);closeAll();setOpen(item,true);}});
  item.addEventListener('mouseleave',()=>{if(desktop()&&!hoverBlocked)timer=setTimeout(()=>{if(!hoverBlocked)setOpen(item,false);},220);});
  item.addEventListener('focusout',event=>{if(matchMedia('(min-width:641px)').matches&&!item.contains(event.relatedTarget))setOpen(item,false);});
  menu.addEventListener('click',event=>event.stopPropagation());
 });
 // Refit the open desktop panel without opening a menu under a stationary pointer.
 let resizeFrame = 0;
 let wasWide = wideMenu.matches;
 function refitOpenMenu() {
  hoverBlocked = true;
  if (wasWide !== wideMenu.matches) closeAll();
  wasWide = wideMenu.matches;
  if (!wasWide || resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
   resizeFrame = 0;
   items.filter(item => item.classList.contains('open')).forEach(place);
  });
 }
 window.addEventListener('resize', refitOpenMenu, {passive:true});
 window.visualViewport?.addEventListener('resize', refitOpenMenu, {passive:true});
 nav.addEventListener('scroll',()=>{if(!matchMedia('(min-width:641px)').matches)return;hoverBlocked=true;const edge=nav.getBoundingClientRect();items.forEach(item=>{if(!item.classList.contains('open'))return;const box=item.getBoundingClientRect();if(box.right<=edge.left||box.left>=edge.right)setOpen(item,false);else place(item);});},{passive:true});
 document.addEventListener('pointermove',event=>{
  const moved=!lastPointer||event.clientX!==lastPointer.x||event.clientY!==lastPointer.y;
  lastPointer={x:event.clientX,y:event.clientY};
  if(!hoverBlocked||!moved)return;
  hoverBlocked=false;
  const item=event.target.closest('.sw7-visual-dropdown');
  if(item&&nav.contains(item)&&desktop()){closeAll();setOpen(item,true);}
 },{passive:true});
 document.addEventListener('click',event=>{if(!nav.contains(event.target))closeAll();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&matchMedia('(min-width:641px)').matches){
  const current=items.find(item=>item.querySelector('.sw7-clean-trigger').getAttribute('aria-expanded')==='true');
  closeAll();if(current)current.querySelector('.sw7-clean-trigger').focus();
 }});

})();

/* Normalize visible mobile artwork, accounting for transparent image margins. */
(function(){const style=document.createElement("style");style.id="sw7-mobile-art-size";style.textContent="@media(max-width:640px){.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-phone-optimized.webp\"]{width:120px!important;height:110px!important;background-size:86.513px 129.770px!important;background-position:16.659px -9.885px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-screen.png\"]{width:120px!important;height:110px!important;background-size:131.706px 116.254px!important;background-position:-12.107px -1.104px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-search-results-optimized.webp\"]{width:120px!important;height:110px!important;background-size:138.223px 121.967px!important;background-position:-13.149px -9.970px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-bottle.png\"]{width:120px!important;height:110px!important;background-size:91.446px 113.313px!important;background-position:1.521px -2.319px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-trophy.png\"]{width:120px!important;height:110px!important;background-size:101.229px 115.116px!important;background-position:9.020px -3.654px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-house-optimized.webp\"]{width:120px!important;height:110px!important;background-size:136.939px 91.293px!important;background-position:-9.896px 11.092px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-repair-tool.png\"]{width:120px!important;height:110px!important;background-size:117.809px 112.037px!important;background-position:2.963px -2.037px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-pool-full-optimized.webp\"]{width:120px!important;height:110px!important;background-size:123.373px 82.249px!important;background-position:-2.088px 14.157px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-serving-tray.png\"]{width:120px!important;height:110px!important;background-size:122.712px 93.220px!important;background-position:-0.339px 1.949px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-cleaning-cart.png\"]{width:120px!important;height:110px!important;background-size:109.669px 110.663px!important;background-position:3.840px 0.000px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-walkie-talkie-optimized.webp\"]{width:120px!important;height:110px!important;background-size:80.630px 120.945px!important;background-position:19.921px -5.039px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-question-mark-optimized.webp\"]{width:120px!important;height:110px!important;background-size:110.482px 132.579px!important;background-position:3.601px -11.579px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-usa-flag.png\"]{width:120px!important;height:110px!important;background-size:111.388px 113.817px!important;background-position:3.785px -1.041px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-24-hour-clock-optimized.webp\"]{width:120px!important;height:110px!important;background-size:124.158px 124.158px!important;background-position:-2.079px -6.634px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-join-the-team-v2-optimized.webp\"]{width:120px!important;height:110px!important;background-size:110.000px 110.000px!important;background-position:4.868px 0.000px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-overview-brochure-optimized.webp\"]{width:120px!important;height:110px!important;background-size:134.314px 134.314px!important;background-position:-7.478px -11.782px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-overview-people-optimized.webp\"]{width:120px!important;height:110px!important;background-size:120.770px 120.770px!important;background-position:-0.578px -6.011px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-overview-telephone-optimized.webp\"]{width:120px!important;height:110px!important;background-size:119.222px 119.222px!important;background-position:-0.039px -3.708px!important;background-repeat:no-repeat!important}.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-home-health.svg\"]{width:120px!important;height:110px!important;background-size:152.381px 133.333px!important;background-position:-16.190px -15.714px!important;background-repeat:no-repeat!important}}";sw7AppendPreparedStyle(style);})();
document.documentElement.classList.remove('sw7-nav-pending');

(function(){var style=document.createElement("style");style.textContent="@media(max-width:640px){.sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-assisted-living-optimized.webp\"]{width:120px!important;height:110px!important;background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important}}";sw7AppendPreparedStyle(style)})();

/* Compact menus open through their category titles, without dot buttons. */
(function () {
 const style = document.createElement('style');
 style.id = 'sw7-compact-menu-no-dots';
 style.textContent = `@media(max-width:640px){
 .sw7-universal-header.sw7-universal-header .sw7-clean-nav.sw7-clean-nav .sw7-visual-dropdown.sw7-visual-dropdown>.sw7-visual-menu-toggle{display:none!important}
 .sw7-universal-header.sw7-universal-header .sw7-clean-nav.sw7-clean-nav .sw7-visual-dropdown.sw7-visual-dropdown>.sw7-clean-trigger{padding-right:0!important}
 }`;
 sw7AppendPreparedStyle(style);
})();

(function(){var s=document.createElement("style");s.textContent=".sw7-clean-nav .sw7-visual-menu .sw7-visual-tile .sw7-visual-art[style*=\"menu-construction-hardhat.webp\"]{background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important}";sw7AppendPreparedStyle(s);})();

/* Current menu wording, no repeated closing actions or button arrows. */
(function(){
 document.querySelectorAll('a[href="careers.html"]').forEach(function(a){
  var label=a.querySelector('.sw7-visual-label');if(label)label.textContent='CONTRACTOR JOBS';else a.textContent='Contractor Jobs';
 });
 document.querySelectorAll('.sw7-bottom-actions').forEach(function(x){x.remove();});
 document.querySelectorAll('button,.sw7-feature-button,.sw7-hero-actions>a,.sw7-new-cta,.sw7-home-industry-view').forEach(function(x){
  var walker=document.createTreeWalker(x,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(function(n){n.nodeValue=n.nodeValue.replace(/[→↗➜➔]/g,'');});
 });
})();

/* Informative section naming and punctuation apply only to its existing routes. */
(function(){var pages=["what-is-seo.html", "what-is-aeo.html", "seo-vs-paid-ads.html", "digital-marketing-vs-seo.html", "when-can-i-expect-my-first-customer-with-seo.html", "how-to-get-more-assisted-living-residents.html", "increase-sales.html", "mojo-vs-vulcan7-real-estate-leads.html", "google-maps-leads.html", "aeo-ai-search.html", "google-business-profile-vs-website.html", "ccc-one-vs-mitchell-collision-repair.html", "sales-during-slow-season.html", "how-long-does-it-take-to-get-leads-from-angi-commercial-cleaning.html", "how-to-get-more-monthly-security-contracts.html", "should-i-hire-an-agency-a-freelancer-or-do-seo-myself.html", "how-do-i-know-if-my-seo-is-working.html", "why-does-my-business-not-show-up-on-google-when-i-search-its-name.html", "what-questions-should-i-ask-before-hiring-an-seo-agency.html", "what-are-red-flags-when-choosing-an-seo-company.html", "if-i-leave-my-agency-do-i-keep-my-google-accounts.html", "how-long-until-seo-starts-bringing-in-leads.html", "my-competitor-shows-up-first-on-google-and-i-don-t-what-are-they-doing-differently.html", "i-just-started-my-business-how-do-i-get-google-to-notice-me.html", "how-do-i-get-my-business-recommended-by-chatgpt.html", "can-i-pay-chatgpt-to-recommend-my-business.html", "how-long-does-it-take-to-show-up-in-ai-answers.html", "why-does-chatgpt-recommend-my-competitor-but-not-me.html", "why-am-i-posting-on-instagram-regularly-but-getting-no-customers.html", "do-i-need-professional-photos-to-succeed-on-instagram.html", "what-if-my-business-is-service-based-can-instagram-still-work-for-me.html", "how-do-i-get-customers-from-social-media-without-paying-for-ads.html", "how-do-i-build-an-email-list-for-my-business.html", "i-don-t-have-time-to-create-content-is-there-a-faster-way.html", "why-are-my-ads-getting-clicks-but-no-customers.html", "should-i-boost-posts-or-use-ads-manager.html", "why-did-my-ad-account-get-restricted.html", "how-do-i-target-the-right-people-with-ads.html", "how-do-i-know-if-my-paid-ads-are-working.html", "do-i-need-a-website-if-i-have-social-media.html", "why-is-my-website-not-bringing-in-customers.html", "wix-or-squarespace-vs-hiring-a-professional.html", "what-do-i-do-if-someone-says-i-don-t-have-rights-to-a-photo-on-my-website.html", "why-is-my-business-not-getting-leads-from-google.html", "does-a-website-actually-help-a-business-get-customers.html", "can-i-get-leads-from-google-without-running-ads.html", "what-is-the-difference-between-seo-and-google-ads.html", "how-do-i-show-up-when-someone-searches-for-my-service-near-me.html", "can-ai-search-recommend-my-business.html", "how-long-does-seo-take-to-work.html", "why-is-seo-ongoing-instead-of-a-one-time-service.html", "can-seo-work-for-a-business-that-serves-more-than-one-city.html", "can-seo-work-if-i-do-not-have-a-storefront.html", "is-seo-worth-it-for-my-business.html", "do-reviews-help-me-get-more-customers-from-google.html", "do-i-need-special-ai-code-on-my-website.html", "will-seo-still-matter-as-people-use-ai-search.html", "how-do-customers-find-local-businesses-online.html", "what-should-a-business-website-include-to-get-more-customers.html", "what-makes-someone-choose-one-business-over-another-online.html", "resources.html", "resources-seo.html", "resources-ai-search.html", "resources-digital-marketing.html", "resources-paid-ads.html", "resources-websites.html"];if(!pages.includes(location.pathname.split("/").pop()))return;var walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nodes=[];while(walk.nextNode())if(!["SCRIPT","STYLE"].includes(walk.currentNode.parentElement.tagName))nodes.push(walk.currentNode);nodes.forEach(function(n){n.nodeValue=n.nodeValue.replace(/[()]/g,"").replace(/[—–]/g,", ").replace(/-/g," ");});})();

/* Match first-paint navigation visibility after the shared header is built. */
(function(){
  const style=document.createElement('style');
  style.id='sw7-nav-responsive-visibility';
  style.textContent=`
/* Extra room for the logo and menu button on narrow or zoomed phone viewports. */
@media(max-width:360px){
  .sw7-universal-header{padding-inline:16px!important}
  .sw7-universal-header .sw7-universal-brand img{width:68px!important}
  .sw7-compact-toggle{right:16px!important}
}

/* The single-row desktop grid has nine original navigation categories. */
@media(max-width:640px){
  .sw7-universal-header:not(.compact-open) .sw7-clean-nav{visibility:hidden!important;pointer-events:none!important}
  .sw7-universal-header.compact-open .sw7-clean-nav{visibility:visible!important;pointer-events:auto!important}
}
`;
  sw7AppendPreparedStyle(style);
})();

/* Same laptop layout before and after the shared header initializes. */
(function(){const style=document.createElement('style');style.id='sw7-desktop-laptop-nav';style.textContent=`
@media(min-width:641px) and (max-width:1640px){html{--sw7-header-height:132px!important}}
/* Laptops retain every link: brand and phone above a full horizontal menu. */
.sw7-header-phone{display:none!important}
@media(min-width:641px){
  body{padding-top:132px!important}
  .sw7-universal-header.sw7-universal-header{height:132px!important;padding:0 clamp(12px,2vw,32px)!important;display:grid!important;grid-template-columns:1fr auto!important;grid-template-rows:74px 58px!important;align-items:center!important;justify-content:stretch!important}
  .sw7-universal-header .sw7-universal-brand{grid-area:1/1!important;min-width:0!important;width:max-content!important;height:74px!important;gap:13px!important;margin:0!important}
  .sw7-universal-header .sw7-universal-brand img{width:112px!important;height:58px!important;flex:none!important}
  .sw7-universal-header .sw7-brand-name{font-size:17px!important}
  .sw7-universal-header .sw7-brand-slogan{font-size:10px!important}
  .sw7-universal-header .sw7-header-phone{grid-area:1/2!important;display:inline-flex!important;align-items:center!important;min-height:44px!important;color:#111!important;text-decoration:none!important;font:700 15px/1 Arial,sans-serif!important;white-space:nowrap!important}
  .sw7-universal-header .sw7-header-phone:hover,.sw7-universal-header .sw7-header-phone:focus-visible{color:#006ff1!important}
  .sw7-universal-header .sw7-clean-nav.sw7-clean-nav{grid-area:2/1/3/3!important;position:static!important;inset:auto!important;display:flex!important;flex-direction:row!important;align-items:stretch!important;justify-content:space-between!important;width:100%!important;max-width:none!important;height:58px!important;min-height:0!important;margin:0!important;padding:0!important;transform:none!important;overflow:visible!important;visibility:visible!important;pointer-events:auto!important;box-shadow:none!important;border:0!important;border-top:1px solid #e4e9ef!important;background:#fff!important;gap:0!important}
  .sw7-universal-header .sw7-clean-nav:after{display:none!important}
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item{position:relative!important;display:flex!important;flex:1 0 auto!important;align-items:center!important;justify-content:center!important;width:auto!important;min-width:max-content!important;height:58px!important;min-height:58px!important;padding:0 clamp(6px,1vw,14px)!important;box-sizing:border-box!important;border:0!important;border-right:1px solid #e4e9ef!important}
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav .sw7-clean-trigger{font:500 13px/1 Arial,sans-serif!important;text-transform:none!important;letter-spacing:0!important;white-space:nowrap!important}
  .sw7-universal-header .sw7-clean-nav .sw7-clean-trigger{display:flex!important;align-items:center!important;justify-content:center!important;height:58px!important;min-height:58px!important;padding:0!important}
  .sw7-universal-header .sw7-compact-toggle,.sw7-compact-overlay,.sw7-page-back-bar{display:none!important}
  /* Use the established desktop dropdown presentation below the second row. */
  .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown>.sw7-clean-menu{position:absolute!important;top:100%!important;left:0!important;right:auto!important;width:max(100%,160px)!important;min-width:160px!important;max-width:none!important;max-height:calc(100dvh - 146px)!important;padding:8px!important;box-sizing:border-box!important;overflow-y:auto!important;background:#07101c!important;border:1px solid #233e5c!important;box-shadow:0 22px 58px rgba(0,0,0,.35)!important;transform:translateY(8px)!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown>.sw7-contact-visual-menu{left:auto!important;right:0!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown.open>.sw7-clean-menu,.sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown:hover>.sw7-clean-menu,.sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown:focus-within>.sw7-clean-menu{transform:none!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-menu .sw7-visual-grid{display:flex!important;flex-direction:column!important;gap:10px!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-tile{display:flex!important;grid-template-columns:none!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;min-height:126px!important;padding:11px 8px!important;gap:7px!important;box-sizing:border-box!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-art{width:86px!important;height:72px!important;background-position:center!important;background-size:contain!important}
  .sw7-universal-header .sw7-clean-nav .sw7-visual-label{width:100%!important;margin:0!important;text-align:center!important;font-size:9px!important;line-height:1.15!important;white-space:normal!important}
}
`;sw7AppendPreparedStyle(style);})();

/* Match initial main-navigation box styling after header initialization. */
(function(){const style=document.createElement("style");style.id="sw7-nav-box-polish";style.textContent=`
/* Visual polish for main navigation boxes only; header and dropdown layouts stay intact. */
@media(min-width:641px){
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item{
    box-sizing:border-box!important;border-top:1px solid transparent!important;border-bottom:1px solid transparent!important;border-right:1px solid rgba(7,16,28,.18)!important;background-color:#399dff!important;background-image:none!important;box-shadow:none!important;
  }
  .sw7-universal-header .sw7-clean-nav>a:first-child{border-left:1px solid rgba(7,16,28,.18)!important}
  .sw7-universal-header .sw7-clean-nav{border-left:0!important;border-color:transparent!important}
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item>.sw7-clean-trigger{font-size:14px!important;font-weight:600!important}
  .sw7-universal-header .sw7-clean-nav>.sw7-clean-item>.sw7-clean-trigger{display:flex!important;align-items:center!important;justify-content:center!important;height:100%!important;min-height:0!important}
  .sw7-universal-header .sw7-clean-nav>a:hover,.sw7-universal-header .sw7-clean-nav>a:focus-visible,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item:hover,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item:focus-within{background:#006ff1!important}
}
/* Retain comfortable spacing at the narrowest horizontal widths. */
@media(min-width:641px) and (max-width:740px){
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item{padding-inline:4px!important}
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item>.sw7-clean-trigger{font-size:13px!important}
}
`;sw7AppendPreparedStyle(style);})();

/* Match the fluid navigation row before and after header initialization. */
(function(){const style=document.createElement("style");style.id="sw7-fluid-nav-width";style.textContent=`
/* Let the navigation span the hero width without moving the brand inset. */
@media(min-width:641px){
  .sw7-universal-header.sw7-universal-header{--sw7-nav-inset:clamp(12px,2vw,32px)}
  .sw7-universal-header .sw7-clean-nav.sw7-clean-nav{width:calc(100% + 2*var(--sw7-nav-inset))!important;max-width:none!important;min-width:0!important;margin-inline:calc(-1*var(--sw7-nav-inset))!important;box-sizing:border-box!important;flex-wrap:nowrap!important}
  .sw7-universal-header .sw7-clean-nav>a,.sw7-universal-header .sw7-clean-nav>.sw7-clean-item{flex:1 1 0!important;min-width:max-content!important}
}
@media(min-width:1641px){
  body{padding-top:144px!important}
  .sw7-universal-header.sw7-universal-header{--sw7-nav-inset:4vw;height:144px!important;padding-inline:4vw!important;grid-template-rows:86px 58px!important}
  .sw7-universal-header .sw7-universal-brand{height:86px!important}
}
`;sw7AppendPreparedStyle(style);})();

/* Shared responsive geometry matches the first-paint stylesheet. */
(function(){const style=document.createElement("style");style.id="sw7-responsive-nav-geometry";style.textContent=`
/* Keep readable laptop links and measure dropdown space from each parent. */
@media(min-width:641px){
  html{--sw7-responsive-header-height:133px}
  html[data-sw7-fit-page][data-sw7-fit-page] body{padding-top:var(--sw7-responsive-header-height)!important}
  html[data-sw7-fit-page] body .sw7-universal-header.sw7-universal-header.sw7-universal-header{height:var(--sw7-responsive-header-height)!important;grid-template-rows:74px auto!important;align-content:start!important}
  html .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown>.sw7-clean-menu{position:fixed!important;left:var(--sw7-menu-left,0px)!important;right:auto!important;top:var(--sw7-menu-top,132px)!important;width:var(--sw7-menu-width,160px)!important;max-width:calc(100vw - 16px)!important;max-height:var(--sw7-menu-height,calc(100dvh - var(--sw7-responsive-header-height) - 8px))!important;overscroll-behavior:contain}
  html .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown:not(.open)>.sw7-clean-menu{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(8px)!important}
  html .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown.open{z-index:2!important}
  html .sw7-universal-header .sw7-clean-nav .sw7-visual-dropdown.open>.sw7-clean-menu{pointer-events:auto!important}
}
@media(min-width:1641px){
  html{--sw7-responsive-header-height:145px}
  html[data-sw7-fit-page] body .sw7-universal-header.sw7-universal-header.sw7-universal-header{grid-template-rows:86px auto!important}
}
@media(min-width:641px){
  html .sw7-universal-header .sw7-clean-nav.sw7-clean-nav{height:59px!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  html .sw7-universal-header .sw7-clean-nav.sw7-clean-nav::-webkit-scrollbar{display:none}
  html .sw7-universal-header .sw7-clean-nav>a,html .sw7-universal-header .sw7-clean-nav>.sw7-clean-item{flex:1 0 auto!important;min-width:max-content!important;padding-inline:clamp(12px,1vw,14px)!important}
  html .sw7-universal-header .sw7-clean-nav>a,html .sw7-universal-header .sw7-clean-nav>.sw7-clean-item>.sw7-clean-trigger{font-size:14px!important}
}
`;sw7AppendPreparedStyle(style);})();

(function(){var style=document.createElement('style');style.id='sw7-nav-fit-all-links';style.textContent="\n/* Keep every desktop navigation entry, including Contact, in view. */\n@media(min-width:641px){\n  html .sw7-universal-header .sw7-clean-nav.sw7-clean-nav{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.55fr) minmax(0,1.2fr) repeat(3,minmax(0,1fr))!important;overflow:visible!important;gap:0!important}\n  html .sw7-universal-header .sw7-clean-nav\u003ea,html .sw7-universal-header .sw7-clean-nav\u003e.sw7-clean-item{min-width:0!important;width:100%!important;padding-inline:3px!important}\n  html .sw7-universal-header .sw7-clean-nav\u003ea,html .sw7-universal-header .sw7-clean-nav\u003e.sw7-clean-item\u003e.sw7-clean-trigger{min-width:0!important;font-size:clamp(11px,1.35vw,14px)!important}\n}";sw7AppendPreparedStyle(style);})();

/* Shared opening-section audit, loaded after the existing layout rules. */
(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='site-hero-audit.css';sw7AppendPreparedStyle(l);if(!document.querySelector('script[data-sw7-opening-audit]')){var s=document.createElement('script');s.src='site-hero-audit.js';document.body.appendChild(s);}})();
/* Shared narrow-preview corrections. */
(function(){var h=document.querySelector('.sw7-universal-header');if(h&&!h.id)h.id='sw7-responsive-header';var l=document.createElement('link');l.rel='stylesheet';l.href='responsive-preview-corrections.css';sw7AppendPreparedStyle(l);})();

/* Readable hero sizing requested for phones and tablets. */
(function(){document.body.id='sw7-readable-layout';var l=document.createElement('link');l.rel='stylesheet';l.href='readable-heroes.css';sw7AppendPreparedStyle(l);})();

/* Corrections specifically requested for cards, About, Catering and mobile branding. */
(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="requested-corrections.css?v=papertrail-wide-frame-20261022";sw7AppendPreparedStyle(l);})();
(function(){var s=document.createElement('script');s.src='mobile-title-fit.js';document.body.appendChild(s);})();

/* Keep the homepage chat and shared footer intact while adding business hours. */
(function () {
  document.querySelectorAll('.global-contact-block .contact-options').forEach(function (options) {
    if (options.querySelector('.hours-option')) return;
    var hours = document.createElement('div');
    hours.className = 'contact-option hours-option';
    hours.innerHTML = '<span class="contact-label">HOURS</span><dl class="hours-list"><dt>Monday-Friday:</dt> <dd>6:30am-5pm PST</dd><dt>Saturday</dt><dd>Closed</dd><dt>Sunday</dt><dd>Closed</dd></dl>';
    options.appendChild(hours);
  });
  var style = document.createElement('style');
  style.textContent = '#sw7-readable-layout .global-contact-block .contact-options{grid-template-columns:minmax(0,.85fr) minmax(0,1.1fr) minmax(0,1.25fr) minmax(250px,1.3fr)!important;column-gap:20px!important}.global-contact-block .hours-option{align-items:center!important;gap:8px!important}.global-contact-block .hours-option .contact-label{text-align:center!important}.global-contact-block .hours-list{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;max-width:20rem;width:100%;margin:0;font-size:16px;font-weight:400;line-height:1.5;text-align:left}.global-contact-block .hours-list dd{margin:0;text-align:right}.global-contact-block .social-links,.global-contact-block .sw7-global-social-links{flex-wrap:wrap}.global-contact-block .contact-option{overflow-wrap:anywhere}@media(max-width:1000px){#sw7-readable-layout .global-contact-block .contact-options{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:700px){#sw7-readable-layout .global-contact-block .contact-options{grid-template-columns:1fr!important}}';
  sw7AppendPreparedStyle(style);
})();

/* Keep the closing actions together immediately before the contact footer. */
(function () {
  var footer=document.querySelector('.global-contact-block');
  if(!footer)return;
  if(document.querySelector('main article.blog-prose'))return;
  var strip=document.querySelector('.sw7-bottom-cta-pair');
  if(!strip){
    strip=document.createElement('section');
    strip.className='sw7-bottom-cta-pair';
    strip.setAttribute('aria-label','Contact StartWeb7');
    strip.setAttribute('data-sw7-preserved','');
    strip.innerHTML='<div class="sw7-hero-actions" data-sw7-preserved><a class="sw7-hero-primary" data-open-home-chat aria-controls="homeContactChat" href="#homeContactChat">Grow Your Business</a><a class="sw7-hero-audit" href="instant-audit.html">Get Your Instant Audit</a></div>';
    footer.parentNode.insertBefore(strip,footer);
  }
  var actions=strip.querySelector('.sw7-hero-actions');
  if(!actions||actions.querySelector('.sw7-meeting-link'))return;
  var meetings=[
    {label:'Schedule a Zoom Meeting',url:'https://calendar.app.google/3TVqRjQGKvP5ckgk8'},
    {label:'Schedule an In-Person Meeting in Los Angeles',url:'https://calendar.app.google/NHw9Z33erixmF2Te7'}
  ];
  meetings.forEach(function(option){
    var meeting=document.createElement('a');
    meeting.className='sw7-meeting-link';
    meeting.href=option.url;
    meeting.target='_blank';
    meeting.rel='noopener noreferrer';
    meeting.textContent=option.label;
    actions.appendChild(meeting);
  });
})();

(()=>{const s=document.createElement("style");s.dataset.pricingNavigationFit="true";s.textContent="@media(min-width:641px){html body .sw7-universal-header#sw7-responsive-header nav.sw7-clean-nav.sw7-clean-nav{grid-template-columns:repeat(10,minmax(0,1fr))!important}}";document.head.append(s)})();

/* Match the existing homepage footer on phones; desktop styles are untouched. */
(function(){var s=document.createElement('style');s.id='sw7-home-mobile-footer';s.textContent="@media(max-width:700px){\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-block{display:block!important;flex-direction:row!important;align-items:normal!important;justify-content:normal!important;text-align:left!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgb(255, 255, 255)!important;border:0px none rgb(8, 20, 32)!important;padding:32px 20px!important;margin:0px!important;min-height:0px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-wrap{display:block!important;flex-direction:row!important;align-items:normal!important;justify-content:normal!important;text-align:left!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;min-height:0px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options{display:grid!important;flex-direction:row!important;align-items:start!important;justify-content:normal!important;text-align:left!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;gap:36px 20px!important;min-height:0px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options > .contact-option:nth-child(1){display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:8px 0px!important;margin:0px!important;gap:8px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options > .contact-option:nth-child(2){display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:8px 0px!important;margin:0px!important;gap:8px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options > .contact-option:nth-child(3){display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:8px 0px!important;margin:0px!important;gap:8px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options > .contact-option:nth-child(4){display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:8px 0px!important;margin:0px!important;gap:20px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-label{display:block!important;flex-direction:row!important;align-items:normal!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:30px!important;font-weight:900!important;line-height:36px!important;letter-spacing:-1.35px!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px 0px 18px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-option strong{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;text-align:left!important;font-family:Arial, Helvetica, sans-serif!important;font-size:14px!important;font-weight:800!important;line-height:17.5px!important;letter-spacing:-0.28px!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;min-height:48px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .email-address-btn{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:14px!important;font-weight:800!important;line-height:17.5px!important;letter-spacing:-0.28px!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;min-height:48px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .social-links,html body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-global-social-links{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:normal!important;letter-spacing:normal!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;gap:8px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .social-links a,html body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-global-social-links a{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;text-align:center!important;font-family:Arial, sans-serif!important;font-size:11px!important;font-weight:800!important;line-height:11px!important;letter-spacing:normal!important;color:rgb(7, 16, 28)!important;background-color:rgb(255, 255, 255)!important;border:1px solid rgb(159, 179, 200)!important;padding:10px 11px!important;margin:0px!important;min-height:44px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .hours-option strong{display:block!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:16px!important;font-weight:800!important;line-height:24px!important;letter-spacing:-0.32px!important;color:rgb(8, 20, 32)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(8, 20, 32)!important;padding:0px!important;margin:0px!important;min-height:48px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .rights-footer{display:flex!important;flex-direction:column!important;align-items:normal!important;justify-content:normal!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:11px!important;font-weight:400!important;line-height:16.5px!important;letter-spacing:0.66px!important;color:rgb(207, 222, 236)!important;background-color:rgb(7, 22, 36)!important;padding:24px 20px!important;margin:0px!important;gap:16px!important;min-height:0px!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-footer-links{display:flex!important;flex-direction:row!important;align-items:normal!important;justify-content:center!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:11px!important;font-weight:400!important;line-height:16.5px!important;letter-spacing:0.66px!important;color:rgb(207, 222, 236)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(207, 222, 236)!important;padding:0px!important;margin:0px!important;gap:12px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-footer-links a{display:block!important;flex-direction:row!important;align-items:normal!important;justify-content:normal!important;text-align:center!important;font-family:Arial, sans-serif!important;font-size:11px!important;font-weight:800!important;line-height:11px!important;letter-spacing:0.88px!important;color:rgb(255, 255, 255)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(255, 255, 255)!important;padding:0px!important;margin:0px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-footer-legal{display:flex!important;flex-direction:row!important;align-items:baseline!important;justify-content:center!important;text-align:center!important;font-family:Arial, Helvetica, sans-serif!important;font-size:11px!important;font-weight:400!important;line-height:16.5px!important;letter-spacing:0.66px!important;color:rgb(207, 222, 236)!important;background-color:rgba(0, 0, 0, 0)!important;border:0px none rgb(207, 222, 236)!important;padding:0px!important;margin:0px!important;gap:16px!important;min-height:auto!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-block{height:auto!important;width:100%!important;box-sizing:border-box!important;max-width:none!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-wrap{width:100%!important;max-width:none!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-options{grid-template-columns:1fr!important;width:100%!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-option{height:auto!important;width:100%!important;box-sizing:border-box!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .contact-option strong,html body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .email-address-btn{height:auto!important;width:100%!important;box-sizing:border-box!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .social-links,html body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-global-social-links{flex-wrap:wrap!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .rights-footer{height:auto!important;width:100%!important;box-sizing:border-box!important;border-top:1px solid #254259!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-footer-links{flex-wrap:wrap!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .sw7-footer-legal span{font-weight:400!important}\nhtml body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-block::before,html body#sw7-readable-layout:not([data-sw7-page=\"home\"]) .global-contact-block::after{content:none!important}\n}";document.head.appendChild(s);})();

/* Shared header and footer contact presentation. */
(function () {
  const header = document.querySelector('.sw7-universal-header');
  const phone = header?.querySelector('.sw7-header-phone');
  const nav = header?.querySelector('.sw7-clean-nav');
  const footer = document.querySelector('.global-contact-block .contact-options');
  const emailMenu = footer?.querySelector('.email-contact-menu');
  if (!phone || !nav || !emailMenu) return;

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('contact-layout.css', document.currentScript.src).href;
  sw7AppendPreparedStyle(stylesheet);

  const desktop = document.createElement('div');
  desktop.className = 'sw7-header-contacts';
  phone.before(desktop);
  desktop.append(emailMenu.cloneNode(true), phone);

  const mobile = document.createElement('div');
  mobile.className = 'sw7-mobile-contacts';
  const mobilePhone = phone.cloneNode(true);
  mobilePhone.removeAttribute('class');
  mobile.append(mobilePhone, emailMenu.cloneNode(true));
  nav.append(mobile);

  const illustrations = {
    call: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path class="icon-accent" d="m4 7 8 6 8-6"/>'
  };
  const socialIcons = {
    instagram: '<rect x="1" y="1" width="22" height="22" rx="6" fill="url(#sw7-instagram-colors)"/><defs><linearGradient id="sw7-instagram-colors" x2=".8" y2="1"><stop stop-color="#833ab4"/><stop offset=".53" stop-color="#e1306c"/><stop offset="1" stop-color="#fcb045"/></linearGradient></defs><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="white" stroke-width="1.5"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="white" stroke-width="1.5"/><circle cx="16.3" cy="7.9" r="1" fill="white"/>',
    tiktok: '<path fill="#25f4ee" d="M13 1h3c.4 3 2 5 5 5v3c-2 0-4-.7-5-1.7v8c0 4-2.7 6.7-6.3 6.7S3 19.4 3 16s2.8-6 6.4-6c.4 0 .7 0 1.1.1v3.4a3 3 0 1 0 2.5 3V1Z" transform="translate(-.8 -.2)"/><path fill="#fe2c55" d="M13 1h3c.4 3 2 5 5 5v3c-2 0-4-.7-5-1.7v8c0 4-2.7 6.7-6.3 6.7S3 19.4 3 16s2.8-6 6.4-6c.4 0 .7 0 1.1.1v3.4a3 3 0 1 0 2.5 3V1Z" transform="translate(.8 .8)"/><path fill="#111" d="M13 1h3c.4 3 2 5 5 5v3c-2 0-4-.7-5-1.7v8c0 4-2.7 6.7-6.3 6.7S3 19.4 3 16s2.8-6 6.4-6c.4 0 .7 0 1.1.1v3.4a3 3 0 1 0 2.5 3V1Z"/>',
    facebook: '<circle cx="12" cy="12" r="11" fill="#0866ff"/><path fill="#fff" d="M13.7 23v-8.4h2.8l.4-3.3h-3.2V9.2c0-.9.3-1.6 1.6-1.6H17v-3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.3 1.5-4.3 4.4v2.4H7.4v3.3h2.8V23z"/>'
  };
  const svg = (paths, className) => '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' + paths + '</svg>';
  const groups = [
    ['call', footer.querySelector('a[href^="tel:"]')],
    ['email', emailMenu.closest('.email-option')]
  ];
  for (const [name, group] of groups) {
    const label = group?.querySelector('.contact-label');
    if (!label) continue;
    if (name === 'call') group.setAttribute('aria-label', 'Call ' + phone.textContent);
    label.outerHTML = svg(illustrations[name], 'sw7-contact-icon');
  }
  document.querySelectorAll("[data-platform]").forEach((slot, index) => {
    const paths = socialIcons[slot.dataset.platform];
    if (paths) slot.innerHTML = svg(paths.replaceAll("sw7-instagram-colors", "platform-gradient-" + index), "sw7-social-icon");
  });
  const social = footer.querySelector('.social-option');
  const linkedIn = document.createElement('a');
  linkedIn.href = 'https://www.linkedin.com/company/startweb7/';
  linkedIn.target = '_blank';
  linkedIn.rel = 'noopener noreferrer';
  linkedIn.setAttribute('aria-label', 'LinkedIn');
  const linkedInIcon = document.createElement('img');
  linkedInIcon.src = new URL('assets/linkedin-in-blue.png', document.currentScript.src).href;
  linkedInIcon.alt = '';
  linkedInIcon.className = 'sw7-social-icon';
  linkedIn.append(linkedInIcon);
  social?.querySelector('.social-links, .sw7-global-social-links')?.append(linkedIn);
  social?.querySelector('.contact-label')?.remove();
  social?.querySelectorAll('a').forEach(link => {
    const name = link.textContent.trim().toLowerCase();
    if (!socialIcons[name]) return;
    link.setAttribute('aria-label', name === 'tiktok' ? 'TikTok' : name[0].toUpperCase() + name.slice(1));
    link.innerHTML = svg(socialIcons[name], 'sw7-social-icon');
  });
  const contactGroup = document.createElement('div');
  contactGroup.className = 'sw7-contact-group';
  footer.prepend(contactGroup);
  contactGroup.append(groups[0][1], groups[1][1]);
  const hours = footer.querySelector('.hours-option');
  hours.innerHTML = '<strong>Business Hours</strong><p>Monday-Friday: 6:30am-5pm PST</p><p>Saturday &amp; Sunday: Closed</p>';
  footer.classList.add('sw7-contact-layout');
})();

const sw7LocalNavigationGate = document.getElementById('sw7-local-navigation-render-gate');
if (sw7LocalNavigationGate) {
  const logo = document.querySelector('.sw7-universal-brand img');
  sw7LocalNavigationGate.setAttribute('data-navigation-ready', '');
  const logoFallback = setTimeout(() => sw7LocalNavigationGate.remove(), 900);
  const releaseNavigation = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      clearTimeout(logoFallback);
      sw7LocalNavigationGate.remove();
    }));
  };
  Promise.resolve(logo?.decode()).catch(() => {}).finally(() => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', releaseNavigation, { once: true });
    } else {
      releaseNavigation();
    }
  });
}