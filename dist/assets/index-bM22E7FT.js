(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();class W{constructor(e){this.app=e,this.routes={},this.currentRoute=null,window.addEventListener("hashchange",()=>this.resolve()),window.addEventListener("load",()=>this.resolve())}on(e,a){return this.routes[e]=a,this}navigate(e){window.location.hash=e}resolve(){const e=window.location.hash.slice(1)||"/",a=this.routes[e];a?(this.currentRoute=e,this.app.classList.remove("page-enter"),this.app.offsetWidth,this.app.innerHTML="",a(this.app),this.app.classList.add("page-enter"),window.scrollTo({top:0,behavior:"instant"})):this.navigate("/")}getCurrent(){return this.currentRoute}}function G(t){t.innerHTML=`
    <!-- Navigation -->
    <nav class="navbar" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#/builder" class="btn btn-primary btn-sm">Get Started</a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-grid"></div>
      <div class="hero-orb-3"></div>

      <!-- Floating decorative elements -->
      <div class="hero-deco hero-deco-1"></div>
      <div class="hero-deco hero-deco-2"></div>
      <div class="hero-deco hero-deco-3"></div>
      <div class="hero-deco hero-deco-4"></div>
      <div class="hero-deco hero-deco-5"></div>

      <!-- Particle system -->
      <div class="particles-container" id="particles"></div>

      <div class="hero-content container">
        <div class="hero-badge">
          <span class="badge">✨ AI-Powered Resume Builder</span>
        </div>
        <h1>Build Your <span class="text-gradient" id="hero-typed">Perfect Resume</span> in Minutes</h1>
        <p class="hero-subtitle">
          Fill in a simple form, choose from stunning templates, and download your professional resume as PDF — all powered by smart AI suggestions.
        </p>
        <div class="hero-cta">
          <a href="#/builder" class="btn btn-primary btn-lg" id="hero-cta-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Start Building
          </a>
          <a href="#how-it-works" class="btn btn-secondary btn-lg">
            See How It Works
          </a>
        </div>
        <div class="hero-stats" id="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-value" data-count="3">0</div>
            <div class="hero-stat-label">Resume Templates</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-text="PDF">PDF</div>
            <div class="hero-stat-label">Instant Download</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-text="AI">AI</div>
            <div class="hero-stat-label">Smart Suggestions</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-count="100" data-suffix="%">0%</div>
            <div class="hero-stat-label">Free & Private</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section" id="features">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Features</span>
          <h2 style="margin-top: var(--sp-4);">Everything You Need to <span class="text-gradient">Stand Out</span></h2>
          <p>Professional tools to create resumes that get noticed by recruiters and pass ATS systems.</p>
        </div>
        <div class="features-grid stagger-children animate-on-scroll">
          <div class="card feature-card hover-shine">
            <div class="feature-icon purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
            </div>
            <h3>AI-Powered Suggestions</h3>
            <p>Get smart recommendations to improve your resume content, from action verbs to quantifiable achievements.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
            </div>
            <h3>Multiple Templates</h3>
            <p>Choose from Modern, Professional, and Creative templates — each designed to highlight your strengths uniquely.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </div>
            <h3>PDF Download</h3>
            <p>Generate a high-quality PDF resume with one click. Print-ready and perfectly formatted every time.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <h3>Portfolio Generator</h3>
            <p>Automatically create a stunning personal portfolio website from your resume data — no coding required.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <h3>Mobile-Friendly</h3>
            <p>Build your resume on any device. Fully responsive design that works seamlessly on phone, tablet, and desktop.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3>Free & Private</h3>
            <p>Your data stays on your device. No sign-ups, no servers, no tracking. 100% private and completely free.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section" id="how-it-works" style="background: var(--bg-surface);">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Simple Process</span>
          <h2 style="margin-top: var(--sp-4);">Three Steps to Your <span class="text-gradient">Dream Resume</span></h2>
          <p>No complicated tools or design skills needed. Just fill, choose, and download.</p>
        </div>
        <div class="steps-grid stagger-children animate-on-scroll">
          <div class="card step-card">
            <div class="step-number">1</div>
            <h3>Fill Your Details</h3>
            <p class="text-secondary">Enter your information in a simple step-by-step form. Name, education, skills, experience — just type in plain English.</p>
          </div>
          <div class="card step-card">
            <div class="step-number">2</div>
            <h3>Choose a Template</h3>
            <p class="text-secondary">Pick from our professionally designed templates. Switch instantly and see a live preview of your resume.</p>
          </div>
          <div class="card step-card">
            <div class="step-number">3</div>
            <h3>Download & Share</h3>
            <p class="text-secondary">Download your resume as a polished PDF or generate a personal portfolio website to share with anyone.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section" id="testimonials">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Loved by Users</span>
          <h2 style="margin-top: var(--sp-4);">What People Are <span class="text-gradient">Saying</span></h2>
          <p>Join thousands who've already built their dream resumes.</p>
        </div>
        <div class="testimonials-grid stagger-children animate-on-scroll">
          <div class="card testimonial-card">
            <div class="testimonial-text">I built my resume in less than 10 minutes and got an interview call the very next week. The AI suggestions were incredibly helpful!</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">SP</div>
              <div class="testimonial-info">
                <strong>Sarah Park</strong>
                <span>Software Engineer</span>
              </div>
            </div>
          </div>
          <div class="card testimonial-card">
            <div class="testimonial-text">The portfolio generator is a game-changer. I shared it with recruiters and it made a huge impression. Best free tool I've used.</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">MR</div>
              <div class="testimonial-info">
                <strong>Michael Rodriguez</strong>
                <span>UX Designer</span>
              </div>
            </div>
          </div>
          <div class="card testimonial-card">
            <div class="testimonial-text">Clean templates, easy to use, and my data stays private. I've recommended it to all my classmates who are job hunting.</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">AK</div>
              <div class="testimonial-info">
                <strong>Aisha Khan</strong>
                <span>CS Graduate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-box animate-on-scroll">
          <h2>Ready to Build Your <span class="text-gradient">Perfect Resume?</span></h2>
          <p>It's free, private, and takes less than 10 minutes. No sign-up required.</p>
          <a href="#/builder" class="btn btn-primary btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Start Building Now
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p class="footer-text">© ${new Date().getFullYear()} ResumeAI Builder by Pintu. Free & open-source.</p>
        <div class="footer-links">
          <a href="#/">Home</a>
          <a href="#/builder">Builder</a>
          <a href="#features">Features</a>
        </div>
      </div>
    </footer>
  `;const e=document.getElementById("navbar"),a=()=>{e.classList.toggle("scrolled",window.scrollY>40)};window.addEventListener("scroll",a),a(),t.querySelectorAll('a[href^="#"]:not([href^="#/"])').forEach(n=>{n.addEventListener("click",s=>{const l=document.querySelector(n.getAttribute("href"));l&&(s.preventDefault(),l.scrollIntoView({behavior:"smooth",block:"start"}))})}),O(),V(),_(),J(),K()}function O(){const t=document.getElementById("particles");if(!t)return;const e=25;for(let a=0;a<e;a++){const n=document.createElement("div");n.className="particle";const s=Math.random()*4+2,l=Math.random()*100,r=Math.random()*12+8,o=Math.random()*10,i=Math.random()>.5?230:270,v=Math.random()*.4+.1;n.style.cssText=`
      width: ${s}px;
      height: ${s}px;
      left: ${l}%;
      bottom: -10px;
      background: hsla(${i}, 90%, 70%, ${v});
      box-shadow: 0 0 ${s*3}px hsla(${i}, 90%, 60%, ${v*.5});
      animation-duration: ${r}s;
      animation-delay: ${o}s;
    `,t.appendChild(n)}}function V(){const t=document.querySelectorAll(".hero-stat-value[data-count]");setTimeout(()=>{t.forEach(e=>{const a=parseInt(e.dataset.count),n=e.dataset.suffix||"",s=1500,l=performance.now();function r(o){const i=o-l,v=Math.min(i/s,1),u=1-Math.pow(1-v,3),g=Math.round(u*a);e.textContent=g+n,v<1?requestAnimationFrame(r):e.classList.add("counted")}requestAnimationFrame(r)})},800)}function _(){const t=document.getElementById("hero-typed");if(!t)return;const e=["Perfect Resume","Career Story","Dream Portfolio","Professional Brand"];let a=0,n=0,s=!1;const l=document.createElement("span");l.className="typewriter-cursor",t.parentNode.insertBefore(l,t.nextSibling),setTimeout(()=>{function r(){const o=e[a];s?(t.textContent=o.substring(0,n-1),n--):(t.textContent=o.substring(0,n+1),n++);let i=s?40:80;!s&&n===o.length?(i=2500,s=!0):s&&n===0&&(s=!1,a=(a+1)%e.length,i=400),setTimeout(r,i)}s=!0,n=e[0].length,setTimeout(r,2e3)},1200)}function J(){const t=document.querySelector(".hero");if(!t)return;const e=t.querySelectorAll(".hero-deco"),a=t.querySelector(".hero-orb-3");t.addEventListener("mousemove",n=>{const s=t.getBoundingClientRect(),l=(n.clientX-s.left)/s.width-.5,r=(n.clientY-s.top)/s.height-.5;e.forEach((o,i)=>{const v=(i+1)*8;o.style.transform+="",o.style.translate=`${l*v}px ${r*v}px`}),a&&(a.style.translate=`${l*-15}px ${r*-15}px`)})}function K(){document.querySelectorAll(".feature-card").forEach(e=>{e.addEventListener("mousemove",a=>{const n=e.getBoundingClientRect(),s=(a.clientX-n.left)/n.width,r=((a.clientY-n.top)/n.height-.5)*-8,o=(s-.5)*8;e.style.transform=`perspective(800px) rotateX(${r}deg) rotateY(${o}deg) translateY(-8px) scale(1.02)`}),e.addEventListener("mouseleave",()=>{e.style.transform=""})})}const M="ai_resume_builder_data";function D(){return{personal:{name:"",title:"",email:"",phone:"",location:"",linkedin:"",website:"",summary:""},education:[],experience:[],skills:[],projects:[],certifications:[],selectedTemplate:"modern"}}function w(t){try{return localStorage.setItem(M,JSON.stringify(t)),!0}catch(e){return console.error("Failed to save data:",e),!1}}function F(){try{const t=localStorage.getItem(M);if(!t)return D();const e=JSON.parse(t),a=D();return{...a,...e,personal:{...a.personal,...e.personal||{}}}}catch(t){return console.error("Failed to load data:",t),D()}}function R(){let t=document.querySelector(".autosave-indicator");t||(t=document.createElement("div"),t.className="autosave-indicator",t.innerHTML=`
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 6 9 17l-5-5"/>
      </svg>
      Saved
    `,document.body.appendChild(t)),t.classList.add("show"),clearTimeout(t._timeout),t._timeout=setTimeout(()=>{t.classList.remove("show")},1500)}function q(t){const e=[],a=t.personal||{};!a.summary||a.summary.trim().length<40?e.push({type:"warning",message:"Your professional summary is too short. Aim for 2–3 sentences that highlight your key strengths, experience level, and career goals.",section:"personal",priority:"high"}):a.summary.length>500&&e.push({type:"tip",message:"Your summary is quite long. Keep it concise — 2–3 impactful sentences work best for first impressions.",section:"personal",priority:"medium"}),(!a.title||a.title.trim().length===0)&&e.push({type:"warning",message:'Add a professional title (e.g., "Full-Stack Developer" or "Marketing Manager") to immediately convey your role.',section:"personal",priority:"high"}),a.linkedin||e.push({type:"tip",message:"Adding your LinkedIn profile URL helps recruiters verify your professional network and endorsements.",section:"personal",priority:"low"});const n=t.experience||[];n.length===0?e.push({type:"warning",message:"You haven't added any work experience. Even internships, freelance work, or volunteer roles count!",section:"experience",priority:"high"}):n.forEach((v,u)=>{const g=v.description||"",j=/\d+%|\d+ /.test(g);g.length>20&&!j&&e.push({type:"tip",message:`Experience #${u+1} ("${v.role||"Untitled"}"): Add metrics to quantify your impact. For example, "Increased sales by 30%" or "Managed a team of 5."`,section:"experience",priority:"medium"});const A=["worked on","helped with","was responsible for","did","handled"],C=g.toLowerCase(),c=A.find(b=>C.includes(b));if(c){const b={"worked on":"developed, engineered, architected","helped with":"contributed to, facilitated, spearheaded","was responsible for":"led, managed, oversaw",did:"executed, implemented, delivered",handled:"managed, coordinated, streamlined"};e.push({type:"tip",message:`Experience #${u+1}: Replace "${c}" with a stronger action verb like: ${b[c]}.`,section:"experience",priority:"medium"})}g.trim().length<20&&g.trim().length>0&&e.push({type:"warning",message:`Experience #${u+1}: Your description is very brief. Add 2–3 bullet points describing your key responsibilities and achievements.`,section:"experience",priority:"high"})});const s=t.skills||[];s.length===0?e.push({type:"warning",message:"Add your technical and soft skills. Most effective resumes list 8–12 key skills.",section:"skills",priority:"high"}):s.length<4?e.push({type:"tip",message:`You have only ${s.length} skill(s). Consider adding more — 8–12 skills gives recruiters a clearer picture of your abilities.`,section:"skills",priority:"medium"}):s.length>20&&e.push({type:"tip",message:"You have many skills listed. Consider keeping only the most relevant ones to avoid diluting your strengths.",section:"skills",priority:"low"}),(t.education||[]).length===0&&e.push({type:"tip",message:"Consider adding your educational background — degree, school, and graduation year.",section:"education",priority:"medium"});const r=t.projects||[];r.length===0?e.push({type:"tip",message:"Adding projects demonstrates practical skills. Include personal projects, open-source contributions, or academic work.",section:"projects",priority:"medium"}):r.forEach((v,u)=>{(!v.techStack||v.techStack.trim().length===0)&&e.push({type:"tip",message:`Project #${u+1} ("${v.name||"Untitled"}"): Add the tech stack you used — this helps recruiters match your skills.`,section:"projects",priority:"low"})}),(t.certifications||[]).length===0&&n.length>0&&e.push({type:"tip",message:"Consider adding relevant certifications. Industry certifications (AWS, Google, PMP, etc.) strengthen your profile.",section:"certifications",priority:"low"}),e.length===0&&e.push({type:"success",message:"Your resume is looking great! All key sections are well-filled. Consider having someone review it for a final polish.",section:"general",priority:"low"});const i={high:0,medium:1,low:2};return e.sort((v,u)=>i[v.priority]-i[u.priority]),e}function N(t){switch(t){case"warning":return'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';case"tip":return'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';case"success":return'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';default:return'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'}}function z(){return`
    <div class="page-bg">
      <div class="page-bg-orb page-bg-orb-1"></div>
      <div class="page-bg-orb page-bg-orb-2"></div>
      <div class="page-bg-orb page-bg-orb-3"></div>
      <div class="page-bg-grid"></div>
      <div class="page-bg-accent page-bg-accent-tl"></div>
      <div class="page-bg-accent page-bg-accent-br"></div>
      ${Array.from({length:8},(e,a)=>{const n=Math.random()*100,s=Math.random()*3+2,l=Math.random()*15+10,r=Math.random()*8,o=Math.random()>.5?230:270,i=Math.random()*.2+.1;return`<div class="page-bg-dot" style="
      left:${n}%;
      width:${s}px;
      height:${s}px;
      bottom:-5px;
      background:hsla(${o},90%,70%,${i});
      box-shadow:0 0 ${s*3}px hsla(${o},90%,60%,${i*.5});
      animation-duration:${l}s;
      animation-delay:${r}s;
    "></div>`}).join("")}
    </div>
  `}const f=[{id:"personal",label:"Personal",icon:"👤"},{id:"education",label:"Education",icon:"🎓"},{id:"experience",label:"Experience",icon:"💼"},{id:"skills",label:"Skills",icon:"⚡"},{id:"projects",label:"Projects",icon:"🚀"},{id:"certifications",label:"Certs",icon:"🏆"}];let h=0,d=null,L=null;function X(t){d=F(),h=0,t.innerHTML=`
    ${z()}
    <nav class="navbar scrolled" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#/" class="btn btn-ghost btn-sm">← Home</a>
        </div>
      </div>
    </nav>

    <div class="form-page">
      <div class="form-wrapper container">
        <div class="form-header">
          <h1>Build Your <span class="text-gradient">Resume</span></h1>
          <p class="text-secondary">Fill in your details step by step. Everything auto-saves as you type.</p>
        </div>

        <!-- Step Indicator -->
        <div class="step-indicator" id="step-indicator"></div>

        <!-- Form Container -->
        <div class="form-container" id="form-container"></div>
      </div>
    </div>
  `,I(),k()}function I(){const t=document.getElementById("step-indicator");t&&(t.innerHTML=f.map((e,a)=>{const n=a===h,s=a<h,l=n?"active":s?"completed":"",r=a<h?"completed":"";return`
      ${a>0?`<div class="step-line ${r}"></div>`:""}
      <div class="step-dot">
        <div class="step-circle ${l}" data-step="${a}">
          ${s?"✓":a+1}
          <span class="step-label">${e.label}</span>
        </div>
      </div>
    `}).join(""),t.querySelectorAll(".step-circle").forEach(e=>{e.addEventListener("click",()=>{const a=parseInt(e.dataset.step);$(),h=a,I(),k()})}))}function k(){const t=document.getElementById("form-container");if(!t)return;const e=f[h];let a="";switch(e.id){case"personal":a=ee();break;case"education":a=te();break;case"experience":a=ie();break;case"skills":a=se();break;case"projects":a=ae();break;case"certifications":a=oe();break}const s=q(d).filter(i=>i.section===e.id||i.section==="general");t.innerHTML=`
    <div class="form-step">
      ${a}

      ${s.length>0?`
        <div class="ai-suggestions">
          <div class="ai-suggestions-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/><circle cx="12" cy="15" r="2"/></svg>
            AI Suggestions
          </div>
          ${s.map(i=>`
            <div class="ai-suggestion-item">
              <span class="ai-suggestion-icon">${N(i.type)}</span>
              <span>${i.message}</span>
            </div>
          `).join("")}
        </div>
      `:""}

      <div class="form-nav">
        <span class="form-nav-info">Step ${h+1} of ${f.length}</span>
        <div class="form-nav-buttons">
          ${h>0?'<button class="btn btn-secondary" id="prev-btn">← Back</button>':""}
          ${h<f.length-1?'<button class="btn btn-primary" id="next-btn">Next →</button>':`<a href="#/preview" class="btn btn-primary" id="finish-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Preview Resume
              </a>`}
        </div>
      </div>
    </div>
  `;const l=document.getElementById("prev-btn"),r=document.getElementById("next-btn"),o=document.getElementById("finish-btn");l&&l.addEventListener("click",()=>T(-1)),r&&r.addEventListener("click",()=>T(1)),o&&o.addEventListener("click",()=>{$(),w(d)}),t.querySelectorAll("input, textarea, select").forEach(i=>{i.addEventListener("input",()=>{clearTimeout(L),L=setTimeout(()=>{$(),w(d),R()},800)})}),t.querySelectorAll(".btn-add").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.section;Q(v)})}),t.querySelectorAll(".btn-remove").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.section,u=parseInt(i.dataset.index);Z(v,u)})})}function T(t){var e;$(),w(d),R(),h=Math.max(0,Math.min(f.length-1,h+t)),I(),k(),(e=document.querySelector(".form-wrapper"))==null||e.scrollIntoView({behavior:"smooth",block:"start"})}function Q(t){$();const e={education:{school:"",degree:"",field:"",startDate:"",endDate:"",gpa:""},experience:{company:"",role:"",startDate:"",endDate:"",description:""},skills:{name:"",level:"Intermediate"},projects:{name:"",description:"",techStack:"",liveUrl:"",repoUrl:""},certifications:{name:"",issuer:"",date:""}};d[t]=d[t]||[],d[t].push({...e[t]}),w(d),k()}function Z(t,e){$(),d[t].splice(e,1),w(d),k()}function $(){const t=document.getElementById("form-container");if(!t)return;const e=f[h];if(e.id==="personal")["name","title","email","phone","location","linkedin","website","summary"].forEach(n=>{const s=t.querySelector(`[data-field="${n}"]`);s&&(d.personal[n]=s.value)});else{const a=t.querySelectorAll(".repeatable-item"),n=[];a.forEach(s=>{const l={};s.querySelectorAll("[data-field]").forEach(r=>{l[r.dataset.field]=r.value}),n.push(l)}),a.length>0&&(d[e.id]=n)}}function ee(){const t=d.personal||{};return`
    <h2 class="form-step-title">${f[0].icon} Personal Information</h2>
    <p class="form-step-subtitle">Let's start with the basics. Tell us about yourself.</p>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Full Name *</label>
        <input type="text" class="form-input" data-field="name" value="${p(t.name)}" placeholder="e.g. John Doe" />
      </div>
      <div class="form-group">
        <label class="form-label">Professional Title *</label>
        <input type="text" class="form-input" data-field="title" value="${p(t.title)}" placeholder="e.g. Full-Stack Developer" />
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" class="form-input" data-field="email" value="${p(t.email)}" placeholder="e.g. john@email.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Phone</label>
        <input type="tel" class="form-input" data-field="phone" value="${p(t.phone)}" placeholder="e.g. +1 (555) 123-4567" />
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Location</label>
        <input type="text" class="form-input" data-field="location" value="${p(t.location)}" placeholder="e.g. San Francisco, CA" />
      </div>
      <div class="form-group">
        <label class="form-label">LinkedIn</label>
        <input type="text" class="form-input" data-field="linkedin" value="${p(t.linkedin)}" placeholder="e.g. linkedin.com/in/johndoe" />
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">Website / Portfolio</label>
      <input type="text" class="form-input" data-field="website" value="${p(t.website)}" placeholder="e.g. johndoe.dev" />
    </div>

    <div class="form-group">
      <label class="form-label">Professional Summary</label>
      <textarea class="form-textarea" data-field="summary" placeholder="Write 2-3 sentences about your professional background, key skills, and career goals…">${p(t.summary)}</textarea>
      <span class="form-hint">Tip: Keep it concise and impactful. Focus on what makes you unique.</span>
    </div>
  `}function te(){return(d.education||[]).length===0&&(d.education=[{school:"",degree:"",field:"",startDate:"",endDate:"",gpa:""}]),`
    <h2 class="form-step-title">${f[1].icon} Education</h2>
    <p class="form-step-subtitle">Add your educational background.</p>

    <div class="repeatable-section">
      ${d.education.map((e,a)=>`
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Education #${a+1}</span>
            ${d.education.length>1?`<button class="btn-remove" data-section="education" data-index="${a}">✕</button>`:""}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">School / University</label>
              <input type="text" class="form-input" data-field="school" value="${p(e.school)}" placeholder="e.g. MIT" />
            </div>
            <div class="form-group">
              <label class="form-label">Degree</label>
              <input type="text" class="form-input" data-field="degree" value="${p(e.degree)}" placeholder="e.g. Bachelor of Science" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Field of Study</label>
              <input type="text" class="form-input" data-field="field" value="${p(e.field)}" placeholder="e.g. Computer Science" />
            </div>
            <div class="form-group">
              <label class="form-label">GPA (optional)</label>
              <input type="text" class="form-input" data-field="gpa" value="${p(e.gpa)}" placeholder="e.g. 3.8" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Year</label>
              <input type="text" class="form-input" data-field="startDate" value="${p(e.startDate)}" placeholder="e.g. 2018" />
            </div>
            <div class="form-group">
              <label class="form-label">End Year</label>
              <input type="text" class="form-input" data-field="endDate" value="${p(e.endDate)}" placeholder="e.g. 2022" />
            </div>
          </div>
        </div>
      `).join("")}
      <button class="btn-add" data-section="education">+ Add Another Education</button>
    </div>
  `}function ie(){return(d.experience||[]).length===0&&(d.experience=[{company:"",role:"",startDate:"",endDate:"",description:""}]),`
    <h2 class="form-step-title">${f[2].icon} Work Experience</h2>
    <p class="form-step-subtitle">Add your work history, most recent first.</p>

    <div class="repeatable-section">
      ${d.experience.map((e,a)=>`
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Experience #${a+1}</span>
            ${d.experience.length>1?`<button class="btn-remove" data-section="experience" data-index="${a}">✕</button>`:""}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Company</label>
              <input type="text" class="form-input" data-field="company" value="${p(e.company)}" placeholder="e.g. Google" />
            </div>
            <div class="form-group">
              <label class="form-label">Role / Title</label>
              <input type="text" class="form-input" data-field="role" value="${p(e.role)}" placeholder="e.g. Software Engineer" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="text" class="form-input" data-field="startDate" value="${p(e.startDate)}" placeholder="e.g. Jan 2022" />
            </div>
            <div class="form-group">
              <label class="form-label">End Date</label>
              <input type="text" class="form-input" data-field="endDate" value="${p(e.endDate)}" placeholder="e.g. Present" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-textarea" data-field="description" placeholder="Describe your responsibilities, achievements, and impact. Use action verbs and metrics!">${p(e.description)}</textarea>
          </div>
        </div>
      `).join("")}
      <button class="btn-add" data-section="experience">+ Add Another Experience</button>
    </div>
  `}function se(){return(d.skills||[]).length===0&&(d.skills=[{name:"",level:"Intermediate"}]),`
    <h2 class="form-step-title">${f[3].icon} Skills</h2>
    <p class="form-step-subtitle">List your technical and soft skills with proficiency levels.</p>

    <div class="repeatable-section">
      ${d.skills.map((e,a)=>`
        <div class="repeatable-item" style="padding: var(--sp-4) var(--sp-5);">
          <div style="display: flex; align-items: center; gap: var(--sp-3);">
            <div style="flex: 1;">
              <input type="text" class="form-input" data-field="name" value="${p(e.name)}" placeholder="e.g. JavaScript, Python, Project Management" />
            </div>
            <div style="width: 150px;">
              <select class="form-select" data-field="level" style="width: 100%;">
                <option value="Beginner" ${e.level==="Beginner"?"selected":""}>Beginner</option>
                <option value="Intermediate" ${e.level==="Intermediate"?"selected":""}>Intermediate</option>
                <option value="Advanced" ${e.level==="Advanced"?"selected":""}>Advanced</option>
                <option value="Expert" ${e.level==="Expert"?"selected":""}>Expert</option>
              </select>
            </div>
            ${d.skills.length>1?`<button class="btn-remove" data-section="skills" data-index="${a}">✕</button>`:""}
          </div>
        </div>
      `).join("")}
      <button class="btn-add" data-section="skills">+ Add Another Skill</button>
    </div>
  `}function ae(){return(d.projects||[]).length===0&&(d.projects=[{name:"",description:"",techStack:"",liveUrl:"",repoUrl:""}]),`
    <h2 class="form-step-title">${f[4].icon} Projects</h2>
    <p class="form-step-subtitle">Showcase your best work — personal projects, open-source, or academic.</p>

    <div class="repeatable-section">
      ${d.projects.map((e,a)=>`
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Project #${a+1}</span>
            ${d.projects.length>1?`<button class="btn-remove" data-section="projects" data-index="${a}">✕</button>`:""}
          </div>
          <div class="form-group">
            <label class="form-label">Project Name</label>
            <input type="text" class="form-input" data-field="name" value="${p(e.name)}" placeholder="e.g. E-Commerce Platform" />
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-textarea" data-field="description" placeholder="What does it do? What problem does it solve? What was your role?">${p(e.description)}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Tech Stack</label>
            <input type="text" class="form-input" data-field="techStack" value="${p(e.techStack)}" placeholder="e.g. React, Node.js, MongoDB" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Live URL (optional)</label>
              <input type="text" class="form-input" data-field="liveUrl" value="${p(e.liveUrl)}" placeholder="e.g. https://myproject.com" />
            </div>
            <div class="form-group">
              <label class="form-label">Repository URL (optional)</label>
              <input type="text" class="form-input" data-field="repoUrl" value="${p(e.repoUrl)}" placeholder="e.g. https://github.com/user/repo" />
            </div>
          </div>
        </div>
      `).join("")}
      <button class="btn-add" data-section="projects">+ Add Another Project</button>
    </div>
  `}function oe(){return(d.certifications||[]).length===0&&(d.certifications=[{name:"",issuer:"",date:""}]),`
    <h2 class="form-step-title">${f[5].icon} Certifications & Achievements</h2>
    <p class="form-step-subtitle">Add any professional certifications, awards, or achievements.</p>

    <div class="repeatable-section">
      ${d.certifications.map((e,a)=>`
        <div class="repeatable-item" style="padding: var(--sp-4) var(--sp-5);">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Certification #${a+1}</span>
            ${d.certifications.length>1?`<button class="btn-remove" data-section="certifications" data-index="${a}">✕</button>`:""}
          </div>
          <div class="form-group">
            <label class="form-label">Certification / Award Name</label>
            <input type="text" class="form-input" data-field="name" value="${p(e.name)}" placeholder="e.g. AWS Solutions Architect" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Issuing Organization</label>
              <input type="text" class="form-input" data-field="issuer" value="${p(e.issuer)}" placeholder="e.g. Amazon Web Services" />
            </div>
            <div class="form-group">
              <label class="form-label">Date</label>
              <input type="text" class="form-input" data-field="date" value="${p(e.date)}" placeholder="e.g. 2023" />
            </div>
          </div>
        </div>
      `).join("")}
      <button class="btn-add" data-section="certifications">+ Add Another Certification</button>
    </div>
  `}function p(t){return t?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"):""}async function ne(t,e="resume.pdf"){const a=document.createElement("div");a.className="download-overlay",a.innerHTML=`
    <div class="spinner"></div>
    <p>Generating your PDF…</p>
  `,document.body.appendChild(a);try{const n={margin:0,filename:e,image:{type:"jpeg",quality:.98},html2canvas:{scale:2,useCORS:!0,letterRendering:!0,logging:!1},jsPDF:{unit:"mm",format:"a4",orientation:"portrait"},pagebreak:{mode:["avoid-all","css","legacy"]}};if(typeof html2pdf>"u")throw new Error("html2pdf.js is not loaded. Please check your internet connection.");await html2pdf().set(n).from(t).save()}catch(n){console.error("PDF generation failed:",n),alert("Failed to generate PDF. Please try again.")}finally{setTimeout(()=>{a.classList.add("fade-out"),setTimeout(()=>a.remove(),300)},500)}}function re(t){const e=t.personal||{},a=t.education||[],n=t.experience||[],s=t.skills||[],l=t.projects||[],r=t.certifications||[],o={Beginner:25,Intermediate:50,Advanced:75,Expert:95};return`
    <div class="resume-modern" style="
      display: grid;
      grid-template-columns: 240px 1fr;
      min-height: 297mm;
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1a1a2e;
      background: #ffffff;
    ">
      <!-- Sidebar -->
      <div style="
        background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
        color: #e0e0e0;
        padding: 36px 24px;
      ">
        <!-- Name -->
        <div style="text-align: center; margin-bottom: 28px;">
          <div style="
            width: 80px; height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, #4F6BFF, #A855F7);
            margin: 0 auto 14px;
            display: flex; align-items: center; justify-content: center;
            font-size: 28pt; font-weight: 800; color: white;
          ">${(e.name||"A").charAt(0).toUpperCase()}</div>
          <h1 style="font-size: 15pt; font-weight: 700; color: #ffffff; margin: 0 0 4px;">${e.name||"Your Name"}</h1>
          <p style="font-size: 9pt; color: #a0a0c0; margin: 0;">${e.title||"Professional Title"}</p>
        </div>

        <!-- Contact -->
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Contact</h3>
          ${e.email?`<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">📧 ${e.email}</p>`:""}
          ${e.phone?`<p style="font-size: 8.5pt; margin-bottom: 6px;">📱 ${e.phone}</p>`:""}
          ${e.location?`<p style="font-size: 8.5pt; margin-bottom: 6px;">📍 ${e.location}</p>`:""}
          ${e.linkedin?`<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">🔗 ${e.linkedin}</p>`:""}
          ${e.website?`<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">🌐 ${e.website}</p>`:""}
        </div>

        <!-- Skills -->
        ${s.length>0?`
          <div style="margin-bottom: 24px;">
            <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Skills</h3>
            ${s.map(i=>`
              <div style="margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                  <span style="font-size: 8.5pt;">${i.name}</span>
                  <span style="font-size: 7.5pt; color: #8080a0;">${i.level||""}</span>
                </div>
                <div style="width: 100%; height: 4px; background: hsla(0,0%,100%,.1); border-radius: 2px;">
                  <div style="width: ${o[i.level]||50}%; height: 100%; background: linear-gradient(90deg, #4F6BFF, #A855F7); border-radius: 2px;"></div>
                </div>
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Certifications -->
        ${r.length>0?`
          <div>
            <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Certifications</h3>
            ${r.map(i=>`
              <div style="margin-bottom: 10px;">
                <p style="font-size: 8.5pt; font-weight: 600; color: #ffffff;">${i.name}</p>
                <p style="font-size: 7.5pt; color: #8080a0;">${i.issuer||""} ${i.date?`· ${i.date}`:""}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      </div>

      <!-- Main Content -->
      <div style="padding: 36px 32px;">
        <!-- Summary -->
        ${e.summary?`
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Professional Summary</h2>
            <p style="font-size: 9.5pt; color: #444; line-height: 1.65;">${e.summary}</p>
          </div>
        `:""}

        <!-- Experience -->
        ${n.length>0?`
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Work Experience</h2>
            ${n.map(i=>`
              <div style="margin-bottom: 18px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 600; color: #1a1a2e; margin: 0;">${i.role||"Role"}</h3>
                  <span style="font-size: 8pt; color: #888;">${i.startDate||""}${i.endDate?` — ${i.endDate}`:""}</span>
                </div>
                <p style="font-size: 9pt; color: #6C63FF; font-weight: 500; margin: 2px 0 8px;">${i.company||"Company"}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.6;">${i.description||""}</p>
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Education -->
        ${a.length>0?`
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Education</h2>
            ${a.map(i=>`
              <div style="margin-bottom: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 10.5pt; font-weight: 600; color: #1a1a2e; margin: 0;">${i.degree||""} ${i.field?`in ${i.field}`:""}</h3>
                  <span style="font-size: 8pt; color: #888;">${i.startDate||""}${i.endDate?` — ${i.endDate}`:""}</span>
                </div>
                <p style="font-size: 9pt; color: #666; margin-top: 2px;">${i.school||"School"} ${i.gpa?`· GPA: ${i.gpa}`:""}</p>
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Projects -->
        ${l.length>0?`
          <div>
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Projects</h2>
            ${l.map(i=>`
              <div style="margin-bottom: 16px;">
                <h3 style="font-size: 10.5pt; font-weight: 600; color: #1a1a2e; margin: 0 0 4px;">${i.name||"Project"}</h3>
                <p style="font-size: 9pt; color: #555; line-height: 1.6; margin-bottom: 4px;">${i.description||""}</p>
                ${i.techStack?`<p style="font-size: 8pt; color: #6C63FF;"><strong>Tech:</strong> ${i.techStack}</p>`:""}
              </div>
            `).join("")}
          </div>
        `:""}
      </div>
    </div>
  `}function le(t){const e=t.personal||{},a=t.education||[],n=t.experience||[],s=t.skills||[],l=t.projects||[],r=t.certifications||[];return`
    <div class="resume-professional" style="
      min-height: 297mm;
      font-family: 'Inter', 'Georgia', serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #2c3e50;
      background: #ffffff;
      padding: 0;
    ">
      <!-- Header -->
      <div style="
        background: linear-gradient(135deg, #0d3b66, #1b4f72);
        color: white;
        padding: 36px 40px;
        text-align: center;
      ">
        <h1 style="font-size: 22pt; font-weight: 800; margin: 0 0 4px; letter-spacing: 1px;">${(e.name||"Your Name").toUpperCase()}</h1>
        <p style="font-size: 11pt; color: #87CEEB; font-weight: 500; margin: 0 0 16px;">${e.title||"Professional Title"}</p>
        <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 20px; font-size: 8.5pt; color: #b0d4f1;">
          ${e.email?`<span>✉ ${e.email}</span>`:""}
          ${e.phone?`<span>☎ ${e.phone}</span>`:""}
          ${e.location?`<span>⊕ ${e.location}</span>`:""}
          ${e.linkedin?`<span>◉ ${e.linkedin}</span>`:""}
          ${e.website?`<span>◎ ${e.website}</span>`:""}
        </div>
      </div>

      <div style="padding: 32px 40px;">
        <!-- Summary -->
        ${e.summary?`
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 12px;">Professional Summary</h2>
            <p style="font-size: 9.5pt; color: #444; line-height: 1.7;">${e.summary}</p>
          </div>
        `:""}

        <!-- Experience -->
        ${n.length>0?`
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Professional Experience</h2>
            ${n.map(o=>`
              <div style="margin-bottom: 18px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 700; color: #2c3e50; margin: 0;">${o.role||"Role"}</h3>
                  <span style="font-size: 8.5pt; color: #0d3b66; font-weight: 600;">${o.startDate||""}${o.endDate?` — ${o.endDate}`:""}</span>
                </div>
                <p style="font-size: 9.5pt; color: #1b4f72; font-weight: 500; font-style: italic; margin: 2px 0 10px;">${o.company||"Company"}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.65;">${o.description||""}</p>
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Two-column layout for Education + Skills -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 26px;">
          <!-- Education -->
          ${a.length>0?`
            <div>
              <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Education</h2>
              ${a.map(o=>`
                <div style="margin-bottom: 12px;">
                  <h3 style="font-size: 10pt; font-weight: 600; color: #2c3e50; margin: 0;">${o.degree||""} ${o.field?`in ${o.field}`:""}</h3>
                  <p style="font-size: 9pt; color: #666; margin: 2px 0;">${o.school||""}</p>
                  <p style="font-size: 8pt; color: #888;">${o.startDate||""}${o.endDate?` — ${o.endDate}`:""} ${o.gpa?`| GPA: ${o.gpa}`:""}</p>
                </div>
              `).join("")}
            </div>
          `:"<div></div>"}

          <!-- Skills -->
          ${s.length>0?`
            <div>
              <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Core Skills</h2>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${s.map(o=>`
                  <span style="
                    display: inline-block;
                    padding: 4px 12px;
                    background: #f0f4f8;
                    border: 1px solid #d0dce8;
                    border-radius: 4px;
                    font-size: 8.5pt;
                    color: #2c3e50;
                    font-weight: 500;
                  ">${o.name}</span>
                `).join("")}
              </div>
            </div>
          `:"<div></div>"}
        </div>

        <!-- Projects -->
        ${l.length>0?`
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Notable Projects</h2>
            ${l.map(o=>`
              <div style="margin-bottom: 14px;">
                <h3 style="font-size: 10pt; font-weight: 600; color: #2c3e50; margin: 0 0 4px;">${o.name||"Project"}</h3>
                <p style="font-size: 9pt; color: #555; line-height: 1.6;">${o.description||""}</p>
                ${o.techStack?`<p style="font-size: 8pt; color: #1b4f72; margin-top: 4px;"><em>Technologies: ${o.techStack}</em></p>`:""}
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Certifications -->
        ${r.length>0?`
          <div>
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Certifications</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${r.map(o=>`
                <div style="padding: 10px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
                  <p style="font-size: 9pt; font-weight: 600; color: #2c3e50; margin: 0;">${o.name}</p>
                  <p style="font-size: 8pt; color: #888; margin: 2px 0 0;">${o.issuer||""} ${o.date?`· ${o.date}`:""}</p>
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>
    </div>
  `}function de(t){const e=t.personal||{},a=t.education||[],n=t.experience||[],s=t.skills||[],l=t.projects||[],r=t.certifications||[],o={Beginner:"#f59e0b",Intermediate:"#3b82f6",Advanced:"#8b5cf6",Expert:"#10b981"};return`
    <div class="resume-creative" style="
      min-height: 297mm;
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1e1e2e;
      background: #ffffff;
    ">
      <!-- Hero Header -->
      <div style="
        background: linear-gradient(135deg, #6b21a8, #4F6BFF, #06b6d4);
        padding: 44px 40px 36px;
        color: white;
        position: relative;
        overflow: hidden;
      ">
        <!-- Decorative circle -->
        <div style="position: absolute; top: -40px; right: -40px; width: 200px; height: 200px; border-radius: 50%; background: hsla(0,0%,100%,.08);"></div>
        <div style="position: absolute; bottom: -60px; left: -30px; width: 160px; height: 160px; border-radius: 50%; background: hsla(0,0%,100%,.05);"></div>

        <div style="position: relative; z-index: 1;">
          <h1 style="font-size: 28pt; font-weight: 900; margin: 0 0 6px; letter-spacing: -0.5px;">${e.name||"Your Name"}</h1>
          <p style="font-size: 13pt; font-weight: 400; opacity: 0.9; margin: 0 0 20px;">${e.title||"Professional Title"}</p>

          <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 8.5pt; opacity: 0.85;">
            ${e.email?`<span>📧 ${e.email}</span>`:""}
            ${e.phone?`<span>📱 ${e.phone}</span>`:""}
            ${e.location?`<span>📍 ${e.location}</span>`:""}
            ${e.linkedin?`<span>🔗 ${e.linkedin}</span>`:""}
            ${e.website?`<span>🌐 ${e.website}</span>`:""}
          </div>
        </div>
      </div>

      <div style="padding: 32px 40px;">
        <!-- Summary -->
        ${e.summary?`
          <div style="margin-bottom: 28px; padding: 20px 24px; background: linear-gradient(135deg, #f5f3ff, #eff6ff); border-radius: 12px; border-left: 4px solid #6b21a8;">
            <p style="font-size: 10pt; color: #444; line-height: 1.7; margin: 0; font-style: italic;">${e.summary}</p>
          </div>
        `:""}

        <!-- Skills (Visual Chips) -->
        ${s.length>0?`
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Skills & Expertise
            </h2>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${s.map(i=>`
                <span style="
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  padding: 6px 14px;
                  background: white;
                  border: 1.5px solid ${o[i.level]||"#8b5cf6"}30;
                  border-radius: 20px;
                  font-size: 8.5pt;
                  font-weight: 500;
                  color: #1e1e2e;
                ">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: ${o[i.level]||"#8b5cf6"};"></span>
                  ${i.name}
                </span>
              `).join("")}
            </div>
          </div>
        `:""}

        <!-- Experience -->
        ${n.length>0?`
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Experience
            </h2>
            ${n.map(i=>`
              <div style="margin-bottom: 20px; padding-left: 20px; border-left: 3px solid #e9d5ff; position: relative;">
                <div style="position: absolute; left: -7px; top: 4px; width: 12px; height: 12px; border-radius: 50%; background: linear-gradient(135deg, #6b21a8, #4F6BFF);"></div>
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 700; color: #1e1e2e; margin: 0;">${i.role||"Role"}</h3>
                  <span style="font-size: 8pt; color: #6b21a8; font-weight: 600; background: #f5f3ff; padding: 2px 10px; border-radius: 10px;">${i.startDate||""}${i.endDate?` — ${i.endDate}`:""}</span>
                </div>
                <p style="font-size: 9.5pt; color: #8b5cf6; font-weight: 600; margin: 2px 0 8px;">${i.company||"Company"}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.65;">${i.description||""}</p>
              </div>
            `).join("")}
          </div>
        `:""}

        <!-- Two-column: Education + Projects -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px;">
          <!-- Education -->
          ${a.length>0?`
            <div>
              <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
                Education
              </h2>
              ${a.map(i=>`
                <div style="margin-bottom: 14px; padding: 14px 16px; background: #faf5ff; border-radius: 10px;">
                  <h3 style="font-size: 10pt; font-weight: 700; color: #1e1e2e; margin: 0 0 2px;">${i.degree||""} ${i.field?`in ${i.field}`:""}</h3>
                  <p style="font-size: 9pt; color: #6b21a8; font-weight: 500; margin: 0 0 2px;">${i.school||""}</p>
                  <p style="font-size: 8pt; color: #888;">${i.startDate||""}${i.endDate?` — ${i.endDate}`:""} ${i.gpa?`| GPA: ${i.gpa}`:""}</p>
                </div>
              `).join("")}
            </div>
          `:"<div></div>"}

          <!-- Certifications -->
          ${r.length>0?`
            <div>
              <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
                Certifications
              </h2>
              ${r.map(i=>`
                <div style="margin-bottom: 10px; padding: 12px 16px; background: #eff6ff; border-radius: 10px;">
                  <p style="font-size: 9pt; font-weight: 600; color: #1e1e2e; margin: 0;">${i.name}</p>
                  <p style="font-size: 8pt; color: #888; margin: 2px 0 0;">${i.issuer||""} ${i.date?`· ${i.date}`:""}</p>
                </div>
              `).join("")}
            </div>
          `:"<div></div>"}
        </div>

        <!-- Projects -->
        ${l.length>0?`
          <div style="margin-top: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Projects
            </h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
              ${l.map(i=>`
                <div style="padding: 16px; background: linear-gradient(135deg, #faf5ff, #f0f4ff); border-radius: 10px; border: 1px solid #e9d5ff;">
                  <h3 style="font-size: 10pt; font-weight: 700; color: #1e1e2e; margin: 0 0 6px;">${i.name||"Project"}</h3>
                  <p style="font-size: 8.5pt; color: #555; line-height: 1.55; margin: 0 0 6px;">${i.description||""}</p>
                  ${i.techStack?`<p style="font-size: 7.5pt; color: #6b21a8; font-weight: 500; margin: 0;"><strong>Stack:</strong> ${i.techStack}</p>`:""}
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>
    </div>
  `}const E={personal:{name:"Alex Johnson",title:"Full-Stack Software Engineer",email:"alex.johnson@email.com",phone:"+1 (555) 234-5678",location:"San Francisco, CA",linkedin:"linkedin.com/in/alexjohnson",website:"alexjohnson.dev",summary:"Passionate full-stack engineer with 5+ years of experience building scalable web applications. Skilled in React, Node.js, and cloud architecture. Led multiple cross-functional teams and delivered products used by 100K+ users."},education:[{school:"University of California, Berkeley",degree:"Bachelor of Science",field:"Computer Science",startDate:"2015",endDate:"2019",gpa:"3.8"}],experience:[{company:"TechCorp Inc.",role:"Senior Software Engineer",startDate:"Jan 2022",endDate:"Present",description:"Led a team of 6 engineers to rebuild the core platform, reducing page load times by 60%. Architected a microservices infrastructure serving 2M+ daily requests. Mentored 3 junior developers and established code review best practices."},{company:"StartupXYZ",role:"Software Engineer",startDate:"Jun 2019",endDate:"Dec 2021",description:"Built and launched a real-time collaboration tool used by 50K+ users. Implemented CI/CD pipelines that reduced deployment time by 75%. Developed RESTful APIs and integrated third-party payment processing systems."}],skills:[{name:"JavaScript / TypeScript",level:"Expert"},{name:"React & Next.js",level:"Expert"},{name:"Node.js & Express",level:"Advanced"},{name:"Python",level:"Advanced"},{name:"AWS / Cloud Architecture",level:"Advanced"},{name:"PostgreSQL & MongoDB",level:"Advanced"},{name:"Docker & Kubernetes",level:"Intermediate"},{name:"GraphQL",level:"Intermediate"},{name:"Git & CI/CD",level:"Expert"},{name:"System Design",level:"Advanced"}],projects:[{name:"DevBoard",description:"A real-time developer dashboard that aggregates GitHub activity, CI/CD pipeline status, and deployment metrics into a single view.",techStack:"React, Node.js, WebSockets, Redis, Docker",liveUrl:"https://devboard.app",repoUrl:"https://github.com/alexj/devboard"},{name:"CloudSync",description:"Cross-platform file synchronization tool with end-to-end encryption. Handles 10K+ concurrent connections with conflict resolution.",techStack:"Electron, Rust, AWS S3, PostgreSQL",liveUrl:"",repoUrl:"https://github.com/alexj/cloudsync"}],certifications:[{name:"AWS Solutions Architect – Associate",issuer:"Amazon Web Services",date:"2023"},{name:"Google Cloud Professional Developer",issuer:"Google Cloud",date:"2022"}],selectedTemplate:"modern"},S={modern:{name:"Modern",desc:"Clean & minimal",render:re},professional:{name:"Professional",desc:"Traditional & formal",render:le},creative:{name:"Creative",desc:"Bold & colorful",render:de}};let m=null,x="modern";function ce(t){var s,l;m=F();const e=m.personal.name&&m.personal.name.trim().length>0,a=e?m:E;x=m.selectedTemplate||"modern";const n=q(a);t.innerHTML=`
    ${z()}
    <nav class="navbar scrolled" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#/builder" class="btn btn-ghost btn-sm">← Edit Resume</a>
          <a href="#/portfolio" class="btn btn-secondary btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            View Portfolio
          </a>
        </div>
      </div>
    </nav>

    <div class="preview-page">
      <div class="container">
        ${e?"":`
          <div style="background: hsla(40,95%,55%,.08); border: 1px solid hsla(40,95%,55%,.2); border-radius: var(--radius-lg); padding: var(--sp-4) var(--sp-6); margin-top: var(--sp-8); display: flex; align-items: center; gap: var(--sp-3);">
            <span style="font-size: 20px;">ℹ️</span>
            <span style="font-size: var(--fs-sm); color: var(--text-secondary);">
              Showing sample data. <a href="#/builder" style="color: var(--clr-primary-light); text-decoration: underline;">Fill in your details</a> to see your own resume.
            </span>
          </div>
        `}

        <div class="preview-wrapper">
          <!-- Sidebar -->
          <div class="preview-sidebar">
            <!-- Templates -->
            <div class="sidebar-section">
              <h3 class="sidebar-title">Templates</h3>
              <div class="template-list" id="template-list">
                ${Object.entries(S).map(([r,o])=>`
                  <div class="template-thumb ${r===x?"active":""}" data-template="${r}">
                    <div class="template-thumb-preview ${r}"></div>
                    <div class="template-thumb-info">
                      <strong>${o.name}</strong>
                      <span>${o.desc}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- Actions -->
            <div class="sidebar-section">
              <h3 class="sidebar-title">Actions</h3>
              <div class="sidebar-actions">
                <button class="btn btn-primary" id="download-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Download PDF
                </button>
                <button class="btn btn-secondary" id="fullscreen-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
                  Preview Full Screen
                </button>
                <a href="#/builder" class="btn btn-ghost" style="width:100%; justify-content:center;">
                  ✏️ Edit Resume
                </a>
              </div>
            </div>

            <!-- AI Tips -->
            ${n.length>0?`
              <div class="sidebar-section ai-panel">
                <div class="ai-panel-header">
                  <h3>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/><circle cx="12" cy="15" r="2"/></svg>
                    AI Tips
                  </h3>
                </div>
                ${n.slice(0,5).map(r=>`
                  <div class="ai-tip">
                    <span class="ai-tip-icon">${N(r.type)}</span>
                    <span>${r.message}</span>
                  </div>
                `).join("")}
              </div>
            `:""}
          </div>

          <!-- Resume Display -->
          <div class="preview-main">
            <div class="resume-container" id="resume-render">
              ${S[x].render(a)}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,document.querySelectorAll(".template-thumb").forEach(r=>{r.addEventListener("click",()=>{x=r.dataset.template,m.selectedTemplate=x,w(m),document.querySelectorAll(".template-thumb").forEach(v=>v.classList.remove("active")),r.classList.add("active");const o=document.getElementById("resume-render"),i=m.personal.name&&m.personal.name.trim().length>0?m:E;o.innerHTML=S[x].render(i)})}),(s=document.getElementById("download-btn"))==null||s.addEventListener("click",async()=>{const r=document.getElementById("resume-render"),o=(m.personal.name||"resume").replace(/\s+/g,"_");await ne(r,`${o}_resume.pdf`)}),(l=document.getElementById("fullscreen-btn"))==null||l.addEventListener("click",()=>{const r=m.personal.name&&m.personal.name.trim().length>0?m:E,o=document.createElement("div");o.className="preview-modal",o.innerHTML=`
      <button class="preview-modal-close" id="close-modal">✕</button>
      <div class="resume-container" style="max-width: 210mm;">
        ${S[x].render(r)}
      </div>
    `,document.body.appendChild(o),o.querySelector("#close-modal").addEventListener("click",()=>o.remove()),o.addEventListener("click",i=>{i.target===o&&o.remove()}),document.addEventListener("keydown",function i(v){v.key==="Escape"&&(o.remove(),document.removeEventListener("keydown",i))})})}function pe(t){const e=F(),n=e.personal.name&&e.personal.name.trim().length>0?e:E,s=n.personal||{},l=n.education||[],r=n.experience||[],o=n.skills||[],i=n.projects||[],v=n.certifications||[],u={Beginner:25,Intermediate:50,Advanced:75,Expert:95},g=i.length,j=o.length,A=r.length,C=v.length;t.innerHTML=`
    ${z()}
    <div class="portfolio-page">
      <!-- Portfolio Nav -->
      <nav class="portfolio-nav">
        <div class="container">
          <a href="#/" class="nav-logo">
            <div class="nav-logo-icon">R</div>
            <span>${s.name||"Portfolio"}</span>
          </a>
          <div class="portfolio-nav-links">
            <a href="#portfolio-about">About</a>
            <a href="#portfolio-skills">Skills</a>
            <a href="#portfolio-projects">Projects</a>
            <a href="#portfolio-experience">Experience</a>
            <a href="#portfolio-contact">Contact</a>
          </div>
        </div>
      </nav>

      <!-- Hero -->
      <section class="portfolio-hero" id="portfolio-hero">
        <div class="portfolio-hero-bg"></div>
        <div class="container">
          <div class="portfolio-hero-content">
            <span class="badge" style="margin-bottom: var(--sp-6);">👋 Welcome to my portfolio</span>
            <h1>Hi, I'm <span class="text-gradient">${s.name||"Your Name"}</span></h1>
            <p class="title-role">${s.title||"Professional Title"}</p>
            <p>${s.summary||"Fill in your resume details to generate your portfolio."}</p>
            <div class="portfolio-hero-links">
              ${s.email?`<a href="mailto:${s.email}" class="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Get In Touch
              </a>`:""}
              ${s.linkedin?`<a href="https://${s.linkedin}" target="_blank" class="btn btn-secondary">LinkedIn →</a>`:""}
              ${s.website?`<a href="https://${s.website}" target="_blank" class="btn btn-ghost" style="border: 1px solid var(--bg-glass-border);">Website →</a>`:""}
            </div>
          </div>
        </div>
      </section>

      <!-- About -->
      <section class="portfolio-about" id="portfolio-about">
        <div class="container">
          <div class="about-grid">
            <div class="about-info animate-on-scroll">
              <span class="badge" style="margin-bottom: var(--sp-4);">About Me</span>
              <h2>Passionate About <span class="text-gradient">Building Great Things</span></h2>
              <p>${s.summary||"Add your professional summary in the resume builder to populate this section."}</p>
              <div class="about-details">
                ${s.location?`
                  <div class="about-detail">
                    <span class="about-detail-label">Location</span>
                    <span class="about-detail-value">📍 ${s.location}</span>
                  </div>
                `:""}
                ${s.email?`
                  <div class="about-detail">
                    <span class="about-detail-label">Email</span>
                    <span class="about-detail-value">📧 ${s.email}</span>
                  </div>
                `:""}
                ${l.length>0?`
                  <div class="about-detail">
                    <span class="about-detail-label">Education</span>
                    <span class="about-detail-value">🎓 ${l[0].degree||""} ${l[0].field?`in ${l[0].field}`:""}</span>
                  </div>
                `:""}
                ${s.website?`
                  <div class="about-detail">
                    <span class="about-detail-label">Website</span>
                    <span class="about-detail-value">🌐 ${s.website}</span>
                  </div>
                `:""}
              </div>
            </div>
            <div class="about-stats animate-on-scroll">
              <div class="about-stats-grid">
                <div class="about-stat">
                  <div class="about-stat-value">${g}+</div>
                  <div class="about-stat-label">Projects</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${j}</div>
                  <div class="about-stat-label">Skills</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${A}</div>
                  <div class="about-stat-label">Roles</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${C}</div>
                  <div class="about-stat-label">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Skills -->
      ${o.length>0?`
        <section class="portfolio-skills" id="portfolio-skills">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Skills</span>
              <h2 style="margin-top: var(--sp-4);">Tools & <span class="text-gradient">Technologies</span></h2>
              <p>Here's what I bring to the table.</p>
            </div>
            <div class="skills-grid stagger-children animate-on-scroll">
              ${o.map(c=>`
                <div class="skill-card" data-level="${u[c.level]||50}">
                  <div class="skill-card-name">${c.name}</div>
                  <div class="skill-bar-track">
                    <div class="skill-bar-fill" style="width: 0%;"></div>
                  </div>
                  <div class="skill-card-level">${c.level||"Intermediate"}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
      `:""}

      <!-- Projects -->
      ${i.length>0?`
        <section class="portfolio-projects" id="portfolio-projects">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Projects</span>
              <h2 style="margin-top: var(--sp-4);">Featured <span class="text-gradient">Work</span></h2>
              <p>A selection of projects I'm proud of.</p>
            </div>
            <div class="projects-grid stagger-children animate-on-scroll">
              ${i.map((c,b)=>`
                <div class="project-card">
                  <div class="project-card-header">
                    <div class="project-card-icon">🚀</div>
                    <h3>${c.name||"Project"}</h3>
                    <p>${c.description||""}</p>
                  </div>
                  <div class="project-card-body">
                    ${c.techStack?`
                      <div class="project-tags">
                        ${c.techStack.split(",").map(y=>`<span class="project-tag">${y.trim()}</span>`).join("")}
                      </div>
                    `:""}
                    ${c.liveUrl||c.repoUrl?`
                      <div class="project-links">
                        ${c.liveUrl?`<a href="${c.liveUrl}" target="_blank" class="project-link">🔗 Live Demo</a>`:""}
                        ${c.repoUrl?`<a href="${c.repoUrl}" target="_blank" class="project-link">📂 Source Code</a>`:""}
                      </div>
                    `:""}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
      `:""}

      <!-- Experience -->
      ${r.length>0?`
        <section class="portfolio-experience" id="portfolio-experience">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Experience</span>
              <h2 style="margin-top: var(--sp-4);">Work <span class="text-gradient">History</span></h2>
              <p>My professional journey so far.</p>
            </div>
            <div class="timeline animate-on-scroll">
              ${r.map(c=>`
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div class="timeline-date">${c.startDate||""}${c.endDate?` — ${c.endDate}`:""}</div>
                  <div class="timeline-content">
                    <h3>${c.role||"Role"}</h3>
                    <h4>${c.company||"Company"}</h4>
                    <p>${c.description||""}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
      `:""}

      <!-- Contact -->
      <section class="portfolio-contact" id="portfolio-contact">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <span class="badge">Contact</span>
            <h2 style="margin-top: var(--sp-4);">Let's <span class="text-gradient">Connect</span></h2>
            <p>I'd love to hear from you. Reach out through any of these channels.</p>
          </div>
          <div class="contact-grid stagger-children animate-on-scroll">
            ${s.email?`
              <div class="contact-card">
                <div class="contact-card-icon">📧</div>
                <h4>Email</h4>
                <a href="mailto:${s.email}">${s.email}</a>
              </div>
            `:""}
            ${s.phone?`
              <div class="contact-card">
                <div class="contact-card-icon">📱</div>
                <h4>Phone</h4>
                <p>${s.phone}</p>
              </div>
            `:""}
            ${s.linkedin?`
              <div class="contact-card">
                <div class="contact-card-icon">🔗</div>
                <h4>LinkedIn</h4>
                <a href="https://${s.linkedin}" target="_blank">${s.linkedin}</a>
              </div>
            `:""}
            ${s.location?`
              <div class="contact-card">
                <div class="contact-card-icon">📍</div>
                <h4>Location</h4>
                <p>${s.location}</p>
              </div>
            `:""}
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="portfolio-footer">
        <p>Built with ❤️ using <a href="#/" style="color: var(--clr-primary-light);">ResumeAI Builder</a></p>
      </footer>

      <!-- Back bar -->
      <div class="portfolio-back-bar">
        <a href="#/preview" class="btn btn-sm btn-ghost">← Resume</a>
        <a href="#/builder" class="btn btn-sm btn-primary">✏️ Edit</a>
      </div>
    </div>
  `,t.querySelectorAll('a[href^="#portfolio-"]').forEach(c=>{c.addEventListener("click",b=>{const y=document.querySelector(c.getAttribute("href"));y&&(b.preventDefault(),y.scrollIntoView({behavior:"smooth",block:"start"}))})}),setTimeout(()=>{const c=t.querySelectorAll(".skill-card"),b=new IntersectionObserver(y=>{y.forEach(B=>{if(B.isIntersecting){const P=B.target,U=P.querySelector(".skill-bar-fill"),Y=P.dataset.level||50;setTimeout(()=>{U.style.width=Y+"%"},200),b.unobserve(P)}})},{threshold:.3});c.forEach(y=>b.observe(y))},100)}const ve=document.getElementById("app"),H=new W(ve);H.on("/",G).on("/builder",X).on("/preview",ce).on("/portfolio",pe);H.resolve();function me(){const t=new IntersectionObserver(a=>{a.forEach(n=>{n.isIntersecting&&n.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -40px 0px"}),e=()=>{document.querySelectorAll(".animate-on-scroll, .stagger-children").forEach(a=>{a.classList.contains("is-visible")||t.observe(a)})};window.addEventListener("hashchange",()=>{setTimeout(e,50)}),setTimeout(e,100)}me();document.addEventListener("mousemove",t=>{const e=document.querySelector(".cta-box");if(e){const a=e.getBoundingClientRect(),n=(t.clientX-a.left)/a.width*100,s=(t.clientY-a.top)/a.height*100;e.style.setProperty("--mouse-x",n+"%"),e.style.setProperty("--mouse-y",s+"%")}});window.addEventListener("beforeunload",t=>{});console.log("%c🚀 ResumeAI Builder loaded","color: #4F6BFF; font-weight: bold; font-size: 14px;");
