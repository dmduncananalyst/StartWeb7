(function(){
  'use strict';

  function flow(category,cta,opening,q1,q2,q3,interest){
    return {category:category,cta:cta,opening:opening,questions:[q1,q2,q3],interest:interest||'Website;SEO + AEO Management'};
  }

  var configs={
  "website-redesign.html": {
    "category": "Service",
    "questions": [
        "Please provide the link to your current website.",
        "How many pages are you looking to redesign?",
        "Do you feel that your products and services are clearly represented on your current website?",
        "Are you looking for a completely new design or updates to your current design?",
        "Do you want to keep your existing content or have it rewritten?",
        "Are there any additional pages or features you would like to include?",
        "Do you have any examples of websites you like?",
        "When would you like your redesigned website completed?"
    ],
    "interest": "Website"
},
  "index.html": {
    "category": "Home",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "about.html": {
    "category": "About",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "services.html": {
    "category": "Services",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "landing-page.html": {
    "category": "Landing Page",
    "questions": [
        "What is your company name and industry?",
        "What is the single product, service, offer, or campaign you want to prioritize?",
        "Who do you want to reach with this page and in what locations, if applicable?",
        "What do you want visitors to do after viewing the page?",
        "How will people discover this page?",
        "Which specific information or fields should the inquiry form collect, if needed?",
        "Do you already have a domain, logo, photographs, and video content?",
        "Do you need any special feature or third-party integration?",
        "When would you like your landing page to be ready?",
        "What is your name, email address, and telephone number?"
    ],
    "interest": "Website",
    "customQuote": true
},
  "business-website.html": {
    "category": "Business Website",
    "questions": [
        "What is your company name and industry?",
        "Which products or services does your company offer?",
        "Which services should have their own individual pages?",
        "Which other pages do you need included in your eight-page website?",
        "Are we creating a new website or replacing an existing one?",
        "Which geographical areas does your company operate in?",
        "What functionality do you need?",
        "Do you have existing branding, written content, photographs, and videos, or do you need help preparing those materials?",
        "Do you already have a domain and access to your current website, if applicable?",
        "When would you like your website to be ready?",
        "What is your name, email address, and telephone number?"
    ],
    "interest": "Website",
    "customQuote": true
},
  "seo-optimized-website.html": {
    "category": "SEO-Optimized Website",
    "questions": [
        "What is your company name, industry, and current website URL, if applicable?",
        "Which products or services do you want to bring more leads or sales to?",
        "Which cities, regions, or geographic markets do you want to target?",
        "What kinds of customers, cases, projects, or purchases are most valuable to your company?",
        "Which companies do you regard as your main competitors?",
        "What questions do potential customers regularly ask about your priority services?",
        "Do you have current service pages, location pages, or articles that should be retained or reviewed?",
        "Do you know whether your website uses Google Search Console or analytics?",
        "Which functions or integrations should the site include?",
        "Do you have existing branding, written content, photography, or videos?",
        "When would you like the website to be ready?",
        "What is your name, email address, and telephone number?"
    ],
    "interest": "Website",
    "customQuote": true
},
  "essentials.html": {
    "category": "Service",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "competitive.html": {
    "category": "Service",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "dominance.html": {
    "category": "Service",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Dominance",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "industries.html": {
    "category": "Industries",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "real-estate-agents.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting real estate clients right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Mojo",
      "Vulcan7",
      "Zillow",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "collision-repair.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting collision repair jobs right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Insurance referrals",
      "Repair shops or dealerships",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "pool-construction.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting pool projects right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Angi",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "general-contractors.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting construction or remodeling projects right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Angi",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "catering.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting catering bookings right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Event planners or venues",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "commercial-cleaning.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting cleaning contracts right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Angi",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "security-services.html": {
    "category": "Industry",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting security contracts right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Property managers",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "nationwide.html": {
    "category": "Nationwide",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "support.html": {
    "category": "Support",
    "cta": "SEE WHAT 24/7 COVERAGE WOULD PROTECT",
    "opening": "Support should match the parts of your website that cannot wait until the next business day.",
    "questions": [
      "What website problem do you need support with?",
      "Does your website take bookings or payments?",
      "Do you need support outside normal business hours?"
    ],
    "interest": "Website"
  },
  "resources.html": {
    "category": "Resources",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "reviews.html": {
    "category": "Reviews",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "faq.html": {
    "category": "FAQ",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "contact.html": {
    "category": "Contact",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "careers.html": {
    "category": "Careers",
    "cta": "SHOW ME WHERE I COULD FIT ON THE STARTWEB7 TEAM",
    "opening": "This conversation is for people interested in working with StartWeb7, not purchasing a service.",
    "questions": [
      "What kind of role are you interested in?",
      "What experience do you have in that role?",
      "Do you have a résumé or examples of your work to share?"
    ],
    "interest": "Careers"
  },
  "aeo-ai-search.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "angi-vs-thumbtack-pool-builders.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting pool projects right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Angi",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "ccc-one-vs-mitchell-collision-repair.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting collision repair jobs right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Insurance referrals",
      "Repair shops or dealerships",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "digital-marketing-vs-seo.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "google-business-profile-vs-website.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "google-maps-leads.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "how-long-does-it-take-to-get-leads-from-angi-commercial-cleaning.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting cleaning contracts right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Angi",
      "Thumbtack",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "how-to-get-more-monthly-security-contracts.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting security contracts right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Property managers",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "increase-sales.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "mojo-vs-vulcan7-real-estate-leads.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting real estate clients right now?"
    ],
    "interest": "Website;SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Mojo",
      "Vulcan7",
      "Zillow",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "sales-during-slow-season.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  },
  "seo-vs-paid-ads.html": {
    "category": "Article",
    "questions": [
      "What’s on your mind about your business?",
      "How are you getting customers right now?"
    ],
    "interest": "SEO + AEO Management",
    "choices": [
      "Referrals",
      "Paid ads",
      "Social media",
      "Repeat customers",
      "Other"
    ],
    "transition": "Don’t stress, let’s work on getting you on a vacation next year."
  }
};

  Object.assign(configs,{"doctors.html": {"category": "Industry", "questions": ["What’s on your mind about your business?", "How are you getting new patients for your medical practice right now?"], "interest": "Website;SEO + AEO Management", "choices": ["Patient referrals", "Physician referrals", "Paid ads", "Social media", "Insurance directories", "Other"], "transition": "Don’t stress, let’s work on getting you on a vacation next year."}, "dentists.html": {"category": "Industry", "questions": ["What’s on your mind about your business?", "How are you getting new patients for your dental practice right now?"], "interest": "Website;SEO + AEO Management", "choices": ["Patient referrals", "Paid ads", "Social media", "Insurance directories", "Other"], "transition": "Don’t stress, let’s work on getting you on a vacation next year."}, "lawyers.html": {"category": "Industry", "questions": ["What’s on your mind about your business?", "How are you getting new clients for your law firm right now?"], "interest": "Website;SEO + AEO Management", "choices": ["Client referrals", "Attorney referrals", "Paid ads", "Social media", "Legal directories", "Other"], "transition": "Don’t stress, let’s work on getting you on a vacation next year."}, "home-health-care.html": {"category": "Industry", "questions": ["What’s on your mind about your business?", "How are you getting new home health care clients right now?"], "interest": "Website;SEO + AEO Management", "choices": ["Family referrals", "Physician referrals", "Hospital or discharge referrals", "Paid ads", "Social media", "Other"], "transition": "Don’t stress, let’s work on getting you on a vacation next year."}, "assisted-living.html": {"category": "Industry", "questions": ["What’s on your mind about your business?", "How are you getting new residents for your assisted living community right now?"], "interest": "Website;SEO + AEO Management", "choices": ["Family referrals", "Placement agencies", "Professional referrals", "Paid ads", "Social media", "Other"], "transition": "Don’t stress, let’s work on getting you on a vacation next year."}});

  var pageKey=(window.location.pathname.split('/').pop()||'index.html').toLowerCase();
  // The customer button on Careers uses the customer conversation, not a job application.
  var chatPageKey=pageKey==='careers.html'?'index.html':pageKey;
  var config=configs[chatPageKey]||configs['index.html'];
  // Every destination has its own invitation; the chat retains that page's questions.
  var specificInvitations={
    "website-redesign.html": ["","","Request a Custom Quote"],
    "index.html": [
        "",
        "",
        "Grow Your Business"
    ],
    "about.html": [
        "Website design. SEO + AEO. StartWeb7.",
        "",
        "Grow Your Business"
    ],
    "services.html": [
        "A website, ongoing SEO, or both.",
        "",
        "Choose My Service"
    ],
    "landing-page.html": [
        "Landing Page Design",
        "",
        "Get More Bookings"
    ],
    "business-website.html": [
        "Make every service easy to understand.",
        "",
        "Build My Website"
    ],
    "seo-optimized-website.html": [
        "A website built for Google and AI recommendations.",
        "",
        "Reach More Customers"
    ],
    "essentials.html": [
        "Monthly SEO + AEO for your services and locations.",
        "",
        "Get More Calls"
    ],
    "competitive.html": [
        "When your competitors keep showing up first.",
        "",
        "Grow Your Business"
    ],
    "dominance.html": [
        "Build recognition for your business across the markets you serve.",
        "",
        "Grow Your Business"
    ],
    "industries.html": [
        "Websites and SEO + AEO for your industry.",
        "",
        "Bring In More Business"
    ],
    "real-estate-agents.html": [
        "Be an option before they choose an agent.",
        "",
        "Grow Your Business"
    ],
    "collision-repair.html": [
        "Be the shop drivers find after an accident.",
        "",
        "Get More Repairs"
    ],
    "pool-construction.html": [
        "Be There When the Planning Starts",
        "",
        "Get More Pool Projects"
    ],
    "general-contractors.html": [
        "Reach homeowners before they hire a contractor.",
        "",
        "Book More Remodeling Projects"
    ],
    "catering.html": [
        "Be on the shortlist before the event is booked.",
        "",
        "Get More Catering Bookings"
    ],
    "commercial-cleaning.html": [
        "Reach the people choosing their next cleaning company.",
        "",
        "Get More Cleaning Contracts"
    ],
    "security-services.html": [
        "Be visible when a property needs protection.",
        "",
        "Get More Security Contracts"
    ],
    "nationwide.html": [
        "StartWeb7 provides SEO + AEO management nationwide.",
        "",
        "Ask About SEO + AEO"
    ],
    "support.html": [
        "Your website matters after business hours, too.",
        "",
        "Add 24/7 Support"
    ],
    "resources.html": [
        "More calls. More bookings. More sales.",
        "",
        "Grow Your Business"
    ],
    "reviews.html": [
        "Real businesses. Websites you can see for yourself.",
        "",
        "Build My Website"
    ],
    "faq.html": [
        "Already getting website visits? Make more of them count.",
        "",
        "Get More Calls"
    ],
    "contact.html": [
        "Website design and ongoing SEO + AEO.",
        "",
        "Grow Your Business"
    ],
    "careers.html": [
        "Design. Development. SEO + AEO.",
        "",
        "Contractor Jobs"
    ],
    "aeo-ai-search.html": [
        "People ask ChatGPT and Claude which businesses to choose.",
        "",
        "Make My Business Easier to Recommend"
    ],
    "angi-vs-thumbtack-pool-builders.html": [
        "Your own website can attract homeowners directly.",
        "",
        "Get Pool Projects Without Buying Leads"
    ],
    "ccc-one-vs-mitchell-collision-repair.html": [
        "Drivers need to find your shop before you can repair their cars.",
        "",
        "Bring More Cars Into My Shop"
    ],
    "digital-marketing-vs-seo.html": [
        "Different channels. The same need for paying clients.",
        "",
        "Get More Business Online"
    ],
    "google-business-profile-vs-website.html": [
        "Your Google profile and website can work together.",
        "",
        "Get More Local Customers"
    ],
    "google-maps-leads.html": [
        "A Maps view is only the beginning.",
        "",
        "Get More Calls From Google"
    ],
    "how-long-does-it-take-to-get-leads-from-angi-commercial-cleaning.html": [
        "Facility managers can come directly to your company.",
        "",
        "Get Cleaning Contracts Without Angi"
    ],
    "how-to-get-more-monthly-security-contracts.html": [
        "Reach businesses that need ongoing coverage.",
        "",
        "Win More Monthly Contracts"
    ],
    "increase-sales.html": [
        "Make it easier to choose what you offer.",
        "",
        "Get More Sales"
    ],
    "mojo-vs-vulcan7-real-estate-leads.html": [
        "Buyers and sellers can come directly to you.",
        "",
        "Attract Clients Without Cold Calling"
    ],
    "sales-during-slow-season.html": [
        "Stay visible before the calendar gets quiet.",
        "",
        "Keep My Schedule Booked"
    ],
    "seo-vs-paid-ads.html": [
        "Paid clicks stop when the campaign does.",
        "",
        "Attract Customers Beyond Ads"
    ]
};
  Object.assign(specificInvitations,{"doctors.html": ["", "", "Get More Patients"], "dentists.html": ["", "", "Get More Patients"], "lawyers.html": ["", "", "Grow Your Business"], "home-health-care.html": ["", "", "Get More Home Care Clients"], "assisted-living.html": ["", "", "Reach More Future Residents"]});

  var invitation=specificInvitations[chatPageKey]||specificInvitations['index.html'];
  var display={headline:invitation[0],body:invitation[1],button:invitation[2]};
  var industryButtonLabels={"interior-design.html": "Get More Clients", "catering.html": "Get More Bookings", "doctors.html": "Get More Patients", "dentists.html": "Get More Patients", "lawyers.html": "Get More Cases", "collision-repair.html": "Get More Repairs", "real-estate-agents.html": "Get More Clients", "pool-construction.html": "Get More Projects", "general-contractors.html": "Get More Projects", "commercial-cleaning.html": "Get More Clients", "security-services.html": "Get More Clients", "home-health-care.html": "Get More Patients", "assisted-living.html": "Get More Residents"};
  if(industryButtonLabels[pageKey])display.button=industryButtonLabels[pageKey];
  var openButton=document.getElementById('openHomeChat');
  var section=document.getElementById('homeContactChat');
  var messages=document.getElementById('homeChatMessages');
  var choices=document.getElementById('homeChatChoices');
  var composer=document.getElementById('homeChatComposer');
  var input=document.getElementById('homeChatInput');
  var reset=document.getElementById('resetHomeChat');
  var close=document.getElementById('closeHomeChat');
  if(!openButton||!section||!messages||!choices||!composer||!input||!reset||!close)return;
  // A modal must escape isolated footer/section stacking contexts. Reuse its
  // existing nodes so prompts, control listeners, and submission logic stay intact.
  if(section.parentElement!==document.body)document.body.appendChild(section);
  if(industryButtonLabels[pageKey])openButton.textContent=industryButtonLabels[pageKey];

  var style=document.createElement('style');
  style.textContent='.sw7-lead-source-cta{display:none!important}.sw7-specific-cta{background:#07101c;color:#fff;padding:88px 6vw;text-align:center;border-top:1px solid #233a50}.sw7-specific-cta-inner{width:min(820px,100%);margin:auto}.sw7-specific-cta h2{margin:0 auto 18px;max-width:820px;font-size:clamp(38px,5vw,68px);line-height:.95;letter-spacing:-.045em}.sw7-specific-cta-copy{max-width:680px;margin:0 auto 30px;color:#c9d5e2;font-size:clamp(16px,1.5vw,20px);line-height:1.55}.sw7-specific-cta button{border:2px solid #0784ff;background:#0784ff;color:#fff;padding:18px 27px;font:900 13px/1.25 inherit;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;max-width:100%}.sw7-specific-cta button:hover,.sw7-specific-cta button:focus-visible{background:#00b887;border-color:#00b887}@media(max-width:700px){.sw7-specific-cta{padding:62px 22px}.sw7-specific-cta h2{font-size:38px}.sw7-specific-cta-copy{font-size:16px}.sw7-specific-cta button{width:100%;padding:17px 14px}}';
  document.head.appendChild(style);

  function addCTA(){ /* Closing actions removed; footer provides contact links. */ }

  function updateLegacyCTAs(){
    var generic=/^(form fill|book an appointment|start a conversation|talk to startweb7|request|contact us|bring leads to you|build your lead source|get more clients)/i;
    document.querySelectorAll('a[data-open-home-chat]').forEach(function(link){
      if(generic.test(link.textContent.trim()))link.textContent=display.button;
    });
  }

  var answers={page:pageKey,cta:display.button,category:config.category,responses:[]};
  var questionIndex=0;
  var step='questions';
  section.hidden=true;
  section.classList.remove('is-open');
  addCTA();
  updateLegacyCTAs();

  function scrollChat(){
    if(section.hidden)return;
    messages.scrollTop=messages.scrollHeight;
    window.requestAnimationFrame(function(){
      if(!section.hidden)messages.scrollTop=messages.scrollHeight;
    });
  }
  function message(text,who){
    var bubble=document.createElement('div');
    bubble.className='sw7-home-chat-message '+who;
    bubble.textContent=text;
    messages.appendChild(bubble);
    scrollChat();
    return bubble;
  }
  function bot(text){message(text,'bot');}
  function ask(question,placeholder,nextStep){
    choices.innerHTML='';
    composer.hidden=false;
    input.value='';
    input.type='text';
    input.autocomplete='off';
    input.placeholder=placeholder||'Type your answer';
    step=nextStep;
    bot(question);
    input.focus({preventScroll:true});
    scrollChat();
  }
  function askChoices(){
    choices.innerHTML='';
    composer.hidden=true;
    step='choices';
    bot(config.questions[questionIndex]);
    var hint=document.createElement('p');
    hint.className='sw7-choice-hint';
    hint.textContent='Click all that apply.';
    choices.appendChild(hint);
    var selected=[];
    var next=document.createElement('button');
    next.type='button';
    next.className='sw7-home-chat-continue';
    next.textContent='Continue';
    next.disabled=true;
    config.choices.forEach(function(label){
      var button=document.createElement('button');
      button.type='button';
      button.className='sw7-answer-choice';
      button.textContent='☐ '+label;
      button.setAttribute('aria-label',label);
      button.setAttribute('role','checkbox');
      button.setAttribute('aria-checked','false');
      button.addEventListener('click',function(){
        var index=selected.indexOf(label);
        if(index<0)selected.push(label);else selected.splice(index,1);
        var active=selected.indexOf(label)>=0;
        button.setAttribute('aria-checked',String(active));
        button.textContent=(active?'✓ ':'☐ ')+label;
        next.disabled=!selected.length;
      });
      choices.appendChild(button);
    });
    next.addEventListener('click',function(){
      if(step!=='choices'||!selected.length)return;
      var value=config.choices.filter(function(label){return selected.indexOf(label)>=0;}).join(', ');
      message(value,'user');
      answers.responses.push({question:config.questions[questionIndex],answer:value});
      questionIndex+=1;
      askPageQuestion();
    });
    choices.appendChild(next);
  }
  var contactIndex=0;
  var contactQuestions=[
    {key:'name',question:'What is your name?',placeholder:'Your name',type:'text',autocomplete:'name'},
    {key:'business',question:'What is your company name? If you don’t have one, write N/A.',placeholder:'Company name or N/A',type:'text',autocomplete:'organization'},
    {key:'contact',question:'What is your email address?',placeholder:'Email address',type:'email',autocomplete:'email'},
    {key:'website',question:'What is your website address? If you don’t have one, write N/A.',placeholder:'Website address or N/A',type:'text',autocomplete:'url'},
    {key:'phone',question:'What is your phone number? This is optional.',placeholder:'Phone number or Skip',type:'text',autocomplete:'tel'}
  ];
  if(pageKey==='website-redesign.html'){
    contactQuestions=contactQuestions.filter(function(item){return item.key!=='website';});
  }
  if(config.customQuote){
    contactQuestions=[];
    display.button='Get a Custom Quote';
  }
  function showContact(){
    if(contactIndex>=contactQuestions.length){
      composer.hidden=true;
      choices.innerHTML='';
      step='ready';
      var send=document.createElement('button');
      send.type='button';send.className='sw7-home-chat-continue';send.textContent='Send';
      send.addEventListener('click',function(){if(step!=='ready')return;step='sending';sendRequest();});
      choices.appendChild(send);
      return;
    }
    var item=contactQuestions[contactIndex];
    ask(item.question,item.placeholder,'details');
    input.type=item.type;input.autocomplete=item.autocomplete;
    if(item.key==='phone'){
      var skip=document.createElement('button');skip.type='button';skip.textContent='Skip phone number';
      skip.addEventListener('click',function(){if(step==='details'&&contactQuestions[contactIndex].key==='phone')nextWithText('Skip');});
      choices.appendChild(skip);
    }
  }
  function askPageQuestion(){
    if(questionIndex>=config.questions.length){showContact();return;}
    if(questionIndex===1&&config.choices){askChoices();return;}
    ask(config.questions[questionIndex],'Type your answer','questions');
  }
  function nextWithText(value){
    if(step==='details'&&contactQuestions[contactIndex].key==='contact'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){bot('Enter a valid email address.');return;}
    var redesignURL=pageKey==='website-redesign.html'&&step==='questions'&&questionIndex===0;
    if(redesignURL||step==='details'&&contactQuestions[contactIndex].key==='website'&&!/^(n\/?a|none|no website)$/i.test(value)){
      var website=value.match(/^https?:\/\//i)?value:'https://'+value;
      try{
        var parsed=new URL(website);
        if(!/^https?:$/.test(parsed.protocol)||!/^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(parsed.hostname))throw new Error('Invalid website');
      }catch(error){bot('Enter a website address like example.com, or write N/A if you do not have one.');return;}
    }
    if(redesignURL)answers.website=website;
    if(config.customQuote && step==='questions'){
      if(questionIndex===0) answers.business=value.split(/[,;\n]/)[0].trim();
      if(questionIndex===config.questions.length-1){
        var email=value.match(/[^\s,;<>@]+@[^\s,;<>@]+\.[a-z]{2,}/i);
        var phone=value.replace(email ? email[0] : '', '').match(/\+?\d?[\s(.-]*\d{3}[\s).-]*\d{3}[\s.-]*\d{4,}/);
        var name=value.replace(email ? email[0] : '', '').replace(phone ? phone[0] : '', '').replace(/^[\s,;:-]+|[\s,;:-]+$/g,'');
        if(!email || !phone || !name){
          bot('Please include your name, email address, and telephone number.');
          return;
        }
        answers.name=name;
        answers.contact=email[0];
        answers.phone=phone[0].trim();
      }
    }
    message(value,'user');
    if(step==='questions'){
      answers.responses.push({question:config.questions[questionIndex],answer:value});
      questionIndex+=1;
      if(questionIndex===1&&config.transition)bot(config.transition);
      askPageQuestion();
    }else if(step==='details'){
      var key=contactQuestions[contactIndex].key;
      answers[key]=key==='phone'&&/^(skip|n\/?a)$/i.test(value)?'':
        key==='website'&&/^(n\/?a|none|no website)$/i.test(value)?'N/A':
        key==='website'?(value.match(/^https?:\/\//i)?value:'https://'+value):value;
      contactIndex+=1;
      showContact();
    }
  }

  function answerSummary(){
    var pageUrl=window.location.protocol==='file:'?'https://startweb7.com/'+pageKey:window.location.href;
    var lines=['STARTWEB7 PAGE-SPECIFIC CHAT','Page: '+document.title,'URL: '+pageUrl,'CTA: '+display.button,'Category: '+config.category,'Website: '+(answers.website||'N/A')];
    answers.responses.forEach(function(item,index){lines.push('Q'+(index+1)+': '+item.question);lines.push('A'+(index+1)+': '+item.answer);});
    return lines.join('\n');
  }
  function submitToHubSpot(){
    var contact=answers.contact||'';
    var isEmail=contact.indexOf('@')>-1;
    var summary=answerSummary();
    var fields=[
      {objectTypeId:'0-1',name:'firstname',value:answers.name||''},
      {objectTypeId:'0-1',name:'company',value:answers.business||''},
      {objectTypeId:'0-2',name:'name',value:answers.business||''},
      {objectTypeId:'0-2',name:'website',value:answers.website||''},
      {objectTypeId:'0-1',name:'email',value:isEmail?contact:''},
      {objectTypeId:'0-1',name:'phone',value:answers.phone||''},
      {objectTypeId:'0-1',name:'startweb7_service_interest',value:config.interest},
      {objectTypeId:'0-1',name:'message',value:summary}
    ].filter(function(field){return field.value;});
    var pageUri=window.location.protocol==='file:'?'https://startweb7.com/'+pageKey:window.location.href;
    var context={pageUri:pageUri,pageName:(document.title+' | '+summary.replace(/\n/g,' | ')).slice(0,1500)};
    function post(fieldList){
      return fetch('https://api.hsforms.com/submissions/v3/integration/submit/247103073/bcf22eda-389c-4b66-a9b9-08988732bfe7',{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:fieldList,context:context})
      });
    }
    return post(fields).then(function(response){
      if(response.ok)return response;
      return response.text().then(function(body){
        throw new Error('HubSpot returned '+response.status+': '+body.slice(0,1200));
      });
    });
  }
  var deliveryStatus=null;
  var requestInFlight=false;
  function sendRequest(){
    if(requestInFlight)return;
    choices.innerHTML='';
    if(!deliveryStatus||!messages.contains(deliveryStatus))deliveryStatus=message('Sending your answers…','bot');
    deliveryStatus.textContent='Sending your answers…';
    requestInFlight=true;
    submitToHubSpot().then(function(){
      deliveryStatus.textContent='Thank you for reaching out! We’ll get back to you shortly.';
    }).catch(function(error){
      console.error('StartWeb7 form submission failed:',error);
      deliveryStatus.textContent='Your answers could not be sent. Please try again, or call 747-381-1883.';
      var retry=document.createElement('button');retry.type='button';retry.textContent='Try again';
      retry.addEventListener('click',sendRequest);choices.appendChild(retry);
    }).finally(function(){requestInFlight=false;scrollChat();});
  }
  function start(){
    answers={page:pageKey,cta:display.button,category:config.category,responses:[]};
    questionIndex=0;
    contactIndex=0;
    deliveryStatus=null;
    requestInFlight=false;
    messages.innerHTML='';
    choices.innerHTML='';
    composer.hidden=true;

    askPageQuestion();
  }
  function openChat(){section.hidden=false;section.classList.add('is-open');openButton.setAttribute('aria-expanded','true');start();}
  function closeChat(){section.classList.remove('is-open');section.hidden=true;openButton.setAttribute('aria-expanded','false');}

  openButton.addEventListener('click',openChat);
  document.addEventListener('click',function(event){
    var trigger=event.target.closest&&event.target.closest('a,button,[data-open-home-chat]');
    if(!trigger||trigger===openButton)return;
    var isCustomerButton=/^Grow Your Business$/i.test(trigger.textContent.replace(/\s+/g,' ').trim());
    if(!trigger.hasAttribute('data-open-home-chat')&&!isCustomerButton)return;
    event.preventDefault();
    openChat();
  });
  window.sw7CustomerChatReady=true;
  if(window.sw7PendingCustomerChat){window.sw7PendingCustomerChat=false;openChat();}
  reset.addEventListener('pointerdown',function(event){event.preventDefault();event.stopPropagation();});
  reset.addEventListener('click',function(event){event.preventDefault();event.stopPropagation();start();});
  close.addEventListener('click',closeChat);
  section.addEventListener('click',function(event){if(event.target===section)closeChat();});
  document.addEventListener('keydown',function(event){if(event.key==='Escape'&&!section.hidden)closeChat();});
  composer.addEventListener('submit',function(event){event.preventDefault();var value=input.value.trim();if(value)nextWithText(value);});
})();

(function(){
  if(!window.visualViewport)return;
  function fitChat(){
    const chat=document.getElementById('homeContactChat');
    if(!chat)return;
    if(window.matchMedia('(max-width:700px)').matches){
      chat.style.setProperty('--sw7-chat-height',window.visualViewport.height+'px');
      chat.style.setProperty('--sw7-chat-top',window.visualViewport.offsetTop+'px');
      const messages=document.getElementById('homeChatMessages');
      if(chat.classList.contains('is-open')&&messages){
        window.requestAnimationFrame(function(){messages.scrollTop=messages.scrollHeight;});
      }
    }else{
      chat.style.removeProperty('--sw7-chat-height');chat.style.removeProperty('--sw7-chat-top');
    }
  }
  window.visualViewport.addEventListener('resize',fitChat);
  window.visualViewport.addEventListener('scroll',fitChat);
  window.addEventListener('resize',fitChat);fitChat();
})();
