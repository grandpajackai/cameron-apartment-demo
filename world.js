(function () {
  var stage = document.getElementById("stage");
  var frame = document.getElementById("frame");
  var screen = document.getElementById("screen");
  var layer = document.getElementById("layer");
  var titles = document.getElementById("titles");
  var caption = document.getElementById("caption");
  var backBtn = document.getElementById("back");
  var viewAllBtn = document.getElementById("view-all");
  var skipBtn = document.getElementById("skip");
  var guide = document.getElementById("guide");
  var markBtn = document.getElementById("mark");
  var directory = document.getElementById("directory");
  var drawer = document.getElementById("drawer");
  var drawerGrid = document.getElementById("drawer-grid");
  var tourModal = document.getElementById("tour-modal");
  var tourForm = document.getElementById("tour-form");
  var tourConfirm = document.getElementById("tour-confirm");
  var tourSelect = document.getElementById("tour-residence");

  function isMobile() {
    return window.innerWidth <= 760 && window.innerHeight > window.innerWidth;
  }

  var FLOORPLANS = [
    {
      id: "studio",
      code: "Plan A1",
      name: "The Studio",
      rent: "$1,950 / mo",
      size: "615 sq ft · Private Balcony",
      img: "./assets/plans/studio.jpg",
      desc: "Wide-plank European white oak, honed travertine bath, custom brushed brass hardware, and floor-to-ceiling twilight glazing.",
      selectVal: "The Studio · A1 ($1,950/mo)"
    },
    {
      id: "1br-corner",
      code: "Plan B2",
      name: "1BR Corner",
      rent: "$2,680 / mo",
      size: "890 sq ft · Dual Corner Exposure",
      img: "./assets/plans/1br-corner.jpg",
      desc: "Northwest and southeast corner glass, monolithic chef's island, fluted oak millwork, and champagne bronze bath fixtures.",
      selectVal: "1BR Corner · B2 ($2,680/mo)"
    },
    {
      id: "2br-skyline",
      code: "Plan C1",
      name: "2BR Skyline",
      rent: "$3,850 / mo",
      size: "1,340 sq ft · Panoramic Terrace",
      img: "./assets/plans/2br-skyline.jpg",
      desc: "Split two-bedroom suites framing downtown Houston, Calacatta Viola marble counters, smoked walnut cabinetry, and dark bronze hardware.",
      selectVal: "2BR Skyline · C1 ($3,850/mo)"
    },
    {
      id: "2br-den",
      code: "Plan C4",
      name: "2BR + Private Den",
      rent: "$4,450 / mo",
      size: "1,620 sq ft · Executive Study",
      img: "./assets/plans/2br-den.jpg",
      desc: "Expansive living gallery paired with a dark walnut executive study, alabaster sconces, and twin walk-in dressing rooms.",
      selectVal: "2BR + Den · C4 ($4,450/mo)"
    },
    {
      id: "penthouse",
      code: "Plan PH1",
      name: "The Penthouse",
      rent: "$8,900 / mo",
      size: "2,840 sq ft · Wraparound Skyline Terrace",
      img: "./assets/plans/penthouse.jpg",
      desc: "Direct private elevator vestibule, 12-foot ceilings, Nero Marquina and Calacatta marble inlays, and unobstructed 270-degree Houston views.",
      selectVal: "The Penthouse · PH1 ($8,900/mo)"
    }
  ];

  var PENTHOUSE_STATIONS = {
    desktop: [
      { id: "terrace", label: "Skyline Terrace", eyebrow: "Penthouse · West Exposure", title: "Skyline Terrace", meta: "36 ft Private Glass Balcony · Unobstructed Downtown Views", desc: "Frameless acoustic glass opens onto a private blue-hour terrace floating above the Houston skyline.", x: 0.13, y: 0.54 },
      { id: "kitchen", label: "Chef's Kitchen", eyebrow: "Penthouse · Culinary Island", title: "Chef's Kitchen", meta: "Honed Calacatta Viola Marble · Integrated Wine & Induction", desc: "Monolithic waterfall stone island beneath hand-patinated brass pendants, built for private dining and late-night hosting.", x: 0.36, y: 0.50 },
      { id: "lounge", label: "Primary Suite & Lounge", eyebrow: "Penthouse · Living Gallery", title: "Living & Primary Suite", meta: "Fluted Walnut Millwork · 12 ft Architectural Ceilings", desc: "Quiet architectural warmth: bespoke walnut library walls, gallery lighting, and direct access to the corner primary wing.", x: 0.72, y: 0.62 },
      { id: "concierge", label: "Private Concierge", eyebrow: "Penthouse · Resident Services", title: "Private Concierge", meta: "24/7 Keyed Elevator Vestibule · White-Glove Arrivals", desc: "Dedicated arrival coordination, in-residence floral and pantry stocking, and valet dispatch directly from your foyer.", x: 0.85, y: 0.52 }
    ],
    mobile: [
      { id: "kitchen", label: "Chef's Kitchen", eyebrow: "Penthouse · Culinary Island", title: "Chef's Kitchen", meta: "Honed Calacatta Viola Marble · Brass Pendants", desc: "Monolithic waterfall stone island built for private dining and effortless entertaining above Houston.", x: 0.30, y: 0.52 },
      { id: "lounge", label: "Skyline Lounge", eyebrow: "Penthouse · Living Gallery", title: "Skyline Lounge", meta: "Fluted Walnut Millwork · Twilight Glass", desc: "Quiet architectural warmth with floor-to-ceiling glazing opening directly onto the downtown skyline.", x: 0.66, y: 0.52 },
      { id: "terrace", label: "Skyline Terrace", eyebrow: "Penthouse · West Exposure", title: "Skyline Terrace", meta: "36 ft Private Balcony · Downtown Views", desc: "Frameless acoustic glass opens onto a private blue-hour terrace floating above Houston.", x: 0.76, y: 0.34 },
      { id: "concierge", label: "Private Concierge", eyebrow: "Penthouse · Resident Services", title: "Private Concierge", meta: "24/7 Keyed Elevator · White-Glove Arrivals", desc: "Dedicated arrival coordination, floral service, and valet dispatch directly from your residence.", x: 0.16, y: 0.34 }
    ]
  };

  var ROOFTOP_STATIONS = {
    desktop: [
      { id: "pool", label: "Infinity Pool", eyebrow: "Rooftop · Level 24", title: "Twilight Infinity Pool", meta: "Heated Saltwater Edge · Unobstructed Skyline Horizon", desc: "Cantilevered glass-edge infinity pool illuminated at dusk, framed by travertine sun ledges and downtown towers.", x: 0.13, y: 0.54 },
      { id: "firepit", label: "Firepit Lounge", eyebrow: "Rooftop · Social Terrace", title: "Sunken Firepit Lounge", meta: "Honed Travertine Conversation Pit · Linear Flame", desc: "Architectural sunken seating recessed around a real linear flame—designed for unhurried Houston evenings.", x: 0.54, y: 0.64 },
      { id: "bar", label: "Onyx Sky Bar", eyebrow: "Rooftop · Residents Club", title: "Onyx Bar & Cabanas", meta: "Backlit Honey Onyx · Private Draped Linen Cabanas", desc: "Resident-only twilight cocktail bar and reservable linen cabanas overlooking the city.", x: 0.85, y: 0.50 }
    ],
    mobile: [
      { id: "pool", label: "Infinity Pool", eyebrow: "Rooftop · Level 24", title: "Twilight Infinity Pool", meta: "Heated Saltwater Edge · Skyline Horizon", desc: "Cantilevered glass-edge infinity pool illuminated at dusk overlooking downtown Houston.", x: 0.24, y: 0.54 },
      { id: "firepit", label: "Firepit Lounge", eyebrow: "Rooftop · Social Terrace", title: "Sunken Firepit Lounge", meta: "Honed Travertine Pit · Linear Flame", desc: "Architectural sunken seating recessed around a linear flame for unhurried Houston evenings.", x: 0.52, y: 0.66 },
      { id: "bar", label: "Skyline Club", eyebrow: "Rooftop · Residents Club", title: "Onyx Bar & Cabanas", meta: "Backlit Honey Onyx · Private Cabanas", desc: "Resident-only twilight cocktail bar and reservable cabanas overlooking the Houston skyline.", x: 0.88, y: 0.48 }
    ]
  };

  var currentScene = "exterior";
  var panX = 0, panY = 0, zoom = 1;
  var frameW = 1280, frameH = 720;
  var wideScene = false;
  var activeStationId = null;
  var crateState = null;
  var transitionAbort = null;

  function computeFrameSize(sceneName) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var mob = isMobile();
    var usePortrait = mob && sceneName !== "lobby";
    wideScene = mob && sceneName === "lobby";
    var plateAspect = usePortrait ? 9 / 16 : 16 / 9;
    var viewAspect = vw / vh;

    if (wideScene) {
      frameH = vh;
      frameW = Math.max(vw * 1.45, vh * plateAspect);
    } else if (viewAspect > plateAspect) {
      frameW = vw;
      frameH = vw / plateAspect;
    } else {
      frameH = vh;
      frameW = vh * plateAspect;
    }

    frame.style.width = Math.round(frameW) + "px";
    frame.style.height = Math.round(frameH) + "px";
    applyCamera(panX, panY, zoom, true);
  }

  function clampPan(px, py, z) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var maxX = Math.max(0, (frameW * z - vw) / 2);
    var maxY = Math.max(0, (frameH * z - vh) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, px)),
      y: Math.max(-maxY, Math.min(maxY, py))
    };
  }

  function applyCamera(px, py, z, immediate) {
    if (z === undefined) z = 1;
    var clamped = clampPan(px, py, z);
    panX = clamped.x;
    panY = clamped.y;
    zoom = z;
    if (immediate) frame.style.transition = "none";
    frame.style.transform = "translate(calc(-50% + " + panX.toFixed(1) + "px), calc(-50% + " + panY.toFixed(1) + "px)) scale(" + zoom.toFixed(4) + ")";
    if (immediate) {
      void frame.offsetWidth;
      frame.style.transition = "";
    }
  }

  function focusPoint(nx, ny, targetZoom) {
    var z = targetZoom || 1.12;
    applyCamera((0.5 - nx) * frameW * z, (0.5 - ny) * frameH * z, z, false);
  }

  function resetCamera(immediate) {
    applyCamera(0, 0, 1, !!immediate);
  }

  function mountMedia(opts) {
    var prevNodes = Array.prototype.slice.call(screen.children);
    var img = document.createElement("img");
    img.src = opts.poster;
    img.alt = "";
    img.decoding = "async";
    screen.appendChild(img);

    function cleanupPrev() {
      prevNodes.forEach(function (n) {
        if (n.tagName === "VIDEO") {
          try { n.pause(); } catch (e) {}
        }
        n.remove();
      });
    }

    if (!opts.videoSrc) {
      if (img.complete) requestAnimationFrame(cleanupPrev);
      else img.onload = function () { requestAnimationFrame(cleanupPrev); };
      return null;
    }

    var vid = document.createElement("video");
    vid.muted = true;
    vid.playsInline = true;
    vid.autoplay = true;
    vid.loop = opts.loop !== false;
    vid.preload = "auto";
    vid.poster = opts.poster;
    vid.src = opts.videoSrc;
    screen.appendChild(vid);

    var revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      vid.classList.add("ready");
      requestAnimationFrame(cleanupPrev);
    }

    if ("requestVideoFrameCallback" in vid) {
      vid.requestVideoFrameCallback(reveal);
    }
    vid.addEventListener("playing", function () { requestAnimationFrame(reveal); }, { once: true });
    vid.addEventListener("loadeddata", function () {
      vid.play().catch(function () {});
      setTimeout(reveal, 120);
    }, { once: true });
    if (opts.onEnded) {
      vid.addEventListener("ended", opts.onEnded, { once: true });
    }
    vid.play().catch(function () { reveal(); });
    setTimeout(function () { if (!revealed) cleanupPrev(); }, 650);
    return vid;
  }

  function showGuide(text) {
    if (!text) { guide.hidden = true; return; }
    guide.textContent = text;
    guide.classList.remove("faded");
    guide.hidden = false;
  }

  function hideGuide() {
    guide.classList.add("faded");
  }

  function showCaption(cfg) {
    caption.innerHTML = "";
    if (cfg.eyebrow) {
      var p = document.createElement("p");
      p.className = "eyebrow";
      p.textContent = cfg.eyebrow;
      caption.appendChild(p);
    }
    var h2 = document.createElement("h2");
    h2.textContent = cfg.title;
    caption.appendChild(h2);
    if (cfg.meta) {
      var m = document.createElement("span");
      m.className = "meta";
      m.textContent = cfg.meta;
      caption.appendChild(m);
    }
    if (cfg.desc) {
      var d = document.createElement("span");
      d.className = "desc";
      d.textContent = cfg.desc;
      caption.appendChild(d);
    }
    if (cfg.actions && cfg.actions.length) {
      var row = document.createElement("div");
      row.className = "actions";
      cfg.actions.forEach(function (act) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = act.label;
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          act.onClick();
        });
        row.appendChild(btn);
      });
      caption.appendChild(row);
    }
    caption.hidden = false;
  }

  function clearCaption() {
    caption.hidden = true;
    activeStationId = null;
    layer.querySelectorAll(".station.active").forEach(function (el) { el.classList.remove("active"); });
  }

  function openTour(selectVal) {
    if (selectVal && tourSelect) tourSelect.value = selectVal;
    tourConfirm.hidden = true;
    if (!tourModal.open) tourModal.showModal();
  }

  function enterExterior() {
    currentScene = "exterior";
    stage.dataset.scene = "exterior";
    computeFrameSize("exterior");
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = false;
    backBtn.hidden = true;
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    var mob = isMobile();
    mountMedia({
      poster: mob ? "./assets/mobile/exterior.jpg" : "./assets/desktop/exterior.jpg",
      videoSrc: mob ? "./assets/mobile/exterior-idle.mp4" : "./assets/desktop/exterior-idle.mp4",
      loop: true
    });

    var door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.setAttribute("aria-label", "Enter Grand Lobby");
    door.style.cssText = mob ? "left:24%;top:50%;width:52%;height:26%;" : "left:38%;top:48%;width:28%;height:36%;";
    door.innerHTML = "<span>Enter The Granee</span>";
    door.addEventListener("click", function () { playExteriorToLobby(); });
    layer.appendChild(door);

    showGuide("Swipe up or open the doors");
  }

  function playExteriorToLobby() {
    hideGuide();
    titles.hidden = true;
    if (isMobile()) { enterLobby(); return; }
    currentScene = "transition";
    stage.dataset.scene = "transition";
    layer.innerHTML = "";
    clearCaption();
    backBtn.hidden = true;
    viewAllBtn.hidden = true;
    skipBtn.hidden = false;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      transitionAbort = null;
      skipBtn.hidden = true;
      enterLobby();
    }
    transitionAbort = finish;

    mountMedia({
      poster: "./assets/desktop/exterior.jpg",
      videoSrc: "./assets/desktop/exterior-to-lobby.mp4",
      loop: false,
      onEnded: finish
    });
    setTimeout(finish, 6200);
  }

  function enterLobby() {
    currentScene = "lobby";
    stage.dataset.scene = "lobby";
    computeFrameSize("lobby");
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Outside";
    backBtn.onclick = function () { enterExterior(); };
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    mountMedia({
      poster: "./assets/desktop/lobby.jpg",
      videoSrc: "./assets/desktop/lobby-idle.mp4",
      loop: true
    });

    var portals = [
      { name: "The Penthouse", css: "left:15%;top:14%;width:16%;height:70%;", onClick: enterPenthouse },
      { name: "Floorplans & Finishes", css: "left:37%;top:22%;width:16%;height:54%;", onClick: function () { enterFloorplans(null); } },
      { name: "The Rooftop", css: "left:64%;top:26%;width:15%;height:48%;", onClick: enterRooftop }
    ];

    portals.forEach(function (p) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "door";
      btn.style.cssText = p.css;
      btn.setAttribute("aria-label", "Enter " + p.name);
      btn.innerHTML = "<span>" + p.name + "</span>";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        hideGuide();
        p.onClick();
      });
      layer.appendChild(btn);
    });

    showGuide(isMobile() ? "Drag to look · Tap a portal" : "Select a portal to explore");
  }

  function buildLivingRoom(sceneKey, stationsByMode, media) {
    currentScene = sceneKey;
    stage.dataset.scene = sceneKey;
    computeFrameSize(sceneKey);
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Grand Lobby";
    backBtn.onclick = function () { enterLobby(); };
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    var mob = isMobile();
    mountMedia({
      poster: mob ? media.mobilePoster : media.desktopPoster,
      videoSrc: mob ? media.mobileVideo : media.desktopVideo,
      loop: true
    });

    var stations = mob ? stationsByMode.mobile : stationsByMode.desktop;
    stations.forEach(function (st) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "station";
      btn.dataset.station = st.id;
      btn.style.left = (st.x * 100) + "%";
      btn.style.top = (st.y * 100) + "%";
      btn.setAttribute("aria-label", st.label);
      btn.innerHTML = '<span class="dot"></span><span class="label">' + st.label + '</span>';
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        hideGuide();
        if (activeStationId === st.id) {
          clearCaption();
          resetCamera(false);
          return;
        }
        activeStationId = st.id;
        layer.querySelectorAll(".station").forEach(function (el) { el.classList.toggle("active", el === btn); });
        focusPoint(st.x, st.y, mob ? 1.06 : 1.12);
        showCaption({
          eyebrow: st.eyebrow,
          title: st.title,
          meta: st.meta,
          desc: st.desc,
          actions: [
            { label: "Book private tour", onClick: function () { openTour(sceneKey === "penthouse" ? "The Penthouse · PH1 ($8,900/mo)" : undefined); } },
            { label: "View floorplans", onClick: function () { enterFloorplans(null); } }
          ]
        });
      });
      layer.appendChild(btn);
    });

    showGuide("Tap any station to explore");
  }

  function enterPenthouse() {
    buildLivingRoom("penthouse", PENTHOUSE_STATIONS, {
      desktopPoster: "./assets/desktop/penthouse.jpg",
      desktopVideo: "./assets/desktop/penthouse-idle.mp4",
      mobilePoster: "./assets/mobile/penthouse.jpg",
      mobileVideo: "./assets/mobile/penthouse-idle.mp4"
    });
  }

  function enterRooftop() {
    buildLivingRoom("rooftop", ROOFTOP_STATIONS, {
      desktopPoster: "./assets/desktop/rooftop.jpg",
      desktopVideo: "./assets/desktop/rooftop-idle.mp4",
      mobilePoster: "./assets/mobile/rooftop.jpg",
      mobileVideo: "./assets/mobile/rooftop-idle.mp4"
    });
  }

  function smootherstep(t) {
    var x = Math.max(0, Math.min(1, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  function enterFloorplans(initialPlanIndex) {
    currentScene = "floorplans";
    stage.dataset.scene = "floorplans";
    computeFrameSize("floorplans");
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Grand Lobby";
    backBtn.onclick = function () { enterLobby(); };
    viewAllBtn.hidden = false;
    skipBtn.hidden = true;

    var mob = isMobile();
    var plateSrc = mob ? "./assets/mobile/floorplans.jpg" : "./assets/desktop/floorplans.jpg";
    mountMedia({ poster: plateSrc, videoSrc: null });

    var crate = document.createElement("div");
    crate.className = "crate-stage";
    layer.appendChild(crate);

    var dim = document.createElement("div");
    dim.className = "crate-dim";
    crate.appendChild(dim);

    var edge = document.createElement("img");
    edge.className = "folio-edge";
    edge.src = plateSrc;
    edge.alt = "";
    edge.style.clipPath = mob ? "polygon(0% 60%, 100% 66%, 100% 100%, 0% 100%)" : "polygon(0% 56%, 100% 66%, 100% 100%, 0% 100%)";
    crate.appendChild(edge);

    var visibleCount = mob ? 3 : 5;
    var offset = 0;
    var liftedIdx = null;
    var slots = [];

    function getSlotGeom(visPos) {
      if (mob) {
        var xs = [0.22, 0.42, 0.62];
        var ys = [0.43, 0.45, 0.47];
        var mw = frameW * 0.34;
        return { x: frameW * xs[visPos] - mw * 0.32, y: frameH * ys[visPos], w: mw, h: mw, rotX: 34, rotY: -10 + visPos * 5, rotZ: -3 + visPos * 2, light: 0.84 + visPos * 0.06 };
      }
      var t = visPos / (visibleCount - 1);
      var dw = frameW * 0.162;
      return { x: frameW * (0.215 + t * 0.388), y: frameH * (0.382 + t * 0.088), w: dw, h: dw, rotX: 38, rotY: -13 + t * 11, rotZ: 4.5 + t * 2.2, light: 0.82 + t * 0.14 };
    }

    function getLiftedPose() {
      var side = mob ? Math.min(frameW * 0.74, frameH * 0.37) : Math.min(frameW * 0.34, frameH * 0.56);
      return {
        x: mob ? (frameW - side) / 2 : frameW * 0.50,
        y: mob ? frameH * 0.11 : (frameH - side) * 0.42,
        w: side,
        h: side
      };
    }

    function applySlotTransform(s) {
      var g = s.geom;
      var lifted = getLiftedPose();
      var pRise = smootherstep(Math.min(1, s.lift * 1.18));
      var pFlat = smootherstep(Math.max(0, (s.lift - 0.14) / 0.86));
      var cx = g.x + (lifted.x - g.x) * pFlat;
      var cy = g.y - Math.sin(s.lift * Math.PI) * 34 + (lifted.y - g.y) * pRise;
      var sc = 1 + (lifted.w / g.w - 1) * pFlat;
      var rx = g.rotX * (1 - pFlat);
      var ry = g.rotY * (1 - pFlat);
      var rz = g.rotZ * (1 - pFlat);
      s.el.style.transform = "translate3d(" + cx.toFixed(1) + "px, " + cy.toFixed(1) + "px, " + (s.lift * 80).toFixed(1) + "px) scale(" + sc.toFixed(4) + ") rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg)";
      s.el.classList.toggle("is-lifted", s.lift > 0.15);
    }

    var rafId = null;
    function tick() {
      var active = false;
      for (var i = 0; i < slots.length; i++) {
        var s = slots[i];
        var diff = s.targetLift - s.lift;
        if (Math.abs(diff) > 0.004) {
          s.lift += diff * 0.16;
          active = true;
        } else {
          s.lift = s.targetLift;
        }
        applySlotTransform(s);
      }
      crate.classList.toggle("has-lifted", liftedIdx !== null);
      if (active) rafId = requestAnimationFrame(tick);
      else rafId = null;
    }

    function kickAnim() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function selectFolio(planIdx) {
      if (liftedIdx === planIdx) {
        liftedIdx = null;
        slots.forEach(function (s) { s.targetLift = 0; });
        clearCaption();
        kickAnim();
        return;
      }
      var visible = slots.some(function (s) { return s.planIdx === planIdx; });
      if (!visible) {
        offset = (planIdx - 1 + FLOORPLANS.length) % FLOORPLANS.length;
        renderSlots();
      }
      liftedIdx = planIdx;
      slots.forEach(function (s) { s.targetLift = s.planIdx === planIdx ? 1 : 0; });
      kickAnim();

      var plan = FLOORPLANS[planIdx];
      showCaption({
        eyebrow: plan.code + " · The Granee",
        title: plan.name,
        meta: plan.rent + " · " + plan.size,
        desc: plan.desc,
        actions: [
          { label: "Schedule private tour", onClick: function () { openTour(plan.selectVal); } },
          { label: "Next folio", onClick: function () { selectFolio((planIdx + 1) % FLOORPLANS.length); } },
          { label: "Return folio", onClick: function () { selectFolio(planIdx); } }
        ]
      });
    }

    function browseCrate(dir) {
      offset = (offset + dir + FLOORPLANS.length) % FLOORPLANS.length;
      renderSlots();
    }

    function renderSlots() {
      slots.forEach(function (s) { s.el.remove(); });
      slots.length = 0;

      for (var i = 0; i < visibleCount; i++) {
        (function (visIdx) {
          var planIdx = (offset + visIdx + FLOORPLANS.length * 10) % FLOORPLANS.length;
          var plan = FLOORPLANS[planIdx];
          var g = getSlotGeom(visIdx);

          var el = document.createElement("div");
          el.className = "folio-slot";
          el.dataset.planIndex = String(planIdx);
          el.style.width = g.w + "px";
          el.style.height = g.h + "px";
          el.style.zIndex = String(1 + (planIdx === liftedIdx ? 7 : 0));
          el.style.setProperty("--light", String(g.light));

          var bin = document.createElement("div");
          bin.className = "folio-bin";
          el.appendChild(bin);

          var card = document.createElement("img");
          card.className = "folio-card";
          card.src = plan.img;
          card.alt = plan.name + " floorplan and material palette";
          card.draggable = false;
          el.appendChild(card);

          crate.appendChild(el);

          var slotObj = { visPos: visIdx, planIdx: planIdx, plan: plan, el: el, card: card, geom: g, lift: planIdx === liftedIdx ? 1 : 0, targetLift: planIdx === liftedIdx ? 1 : 0 };
          applySlotTransform(slotObj);
          slots.push(slotObj);

          var sx = 0, sy = 0, moved = false;
          el.addEventListener("pointerdown", function (e) { e.stopPropagation(); sx = e.clientX; sy = e.clientY; moved = false; });
          el.addEventListener("pointermove", function (e) { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true; });
          el.addEventListener("pointerup", function (e) {
            e.stopPropagation();
            var dx = e.clientX - sx;
            var dy = e.clientY - sy;
            if (!moved || dy < -28) { hideGuide(); selectFolio(planIdx); }
            else if (Math.abs(dx) > 34 && liftedIdx === null) { hideGuide(); browseCrate(dx > 0 ? -1 : 1); }
          });
        })(i);
      }
    }

    crateState = { selectFolio: selectFolio, dismiss: function () { if (liftedIdx !== null) selectFolio(liftedIdx); } };
    renderSlots();
    showGuide(mob ? "Tap a folio · Swipe to browse" : "Click any folio to lift · Drag sideways to browse");

    if (initialPlanIndex !== null && initialPlanIndex !== undefined) {
      setTimeout(function () { selectFolio(initialPlanIndex); }, 80);
    }
  }

  var dragStart = null;
  var dragPanStart = { x: 0, y: 0 };
  var didDrag = false;

  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button, a, dialog, .folio-slot, .station, .door")) return;
    dragStart = { x: e.clientX, y: e.clientY };
    dragPanStart = { x: panX, y: panY };
    didDrag = false;
    stage.classList.add("dragging");
  });

  window.addEventListener("pointermove", function (e) {
    if (!dragStart) return;
    var dx = e.clientX - dragStart.x;
    var dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 8) didDrag = true;
    if (wideScene || zoom > 1.01) applyCamera(dragPanStart.x + dx, dragPanStart.y + dy, zoom, true);
  });

  window.addEventListener("pointerup", function (e) {
    if (!dragStart) return;
    var dy = e.clientY - dragStart.y;
    dragStart = null;
    stage.classList.remove("dragging");

    if (currentScene === "exterior" && dy < -48) { playExteriorToLobby(); return; }
    if (!didDrag) {
      if (currentScene === "floorplans" && crateState) crateState.dismiss();
      else if (activeStationId) { clearCaption(); resetCamera(false); }
    }
  });

  markBtn.addEventListener("click", function () { directory.showModal(); });
  document.getElementById("close-dir").addEventListener("click", function () { directory.close(); });
  directory.addEventListener("click", function (e) { if (e.target === directory) directory.close(); });

  document.getElementById("dir-nav").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-goto]");
    if (!btn) return;
    directory.close();
    var dest = btn.dataset.goto;
    if (dest === "exterior") enterExterior();
    else if (dest === "lobby") enterLobby();
    else if (dest === "penthouse") enterPenthouse();
    else if (dest === "rooftop") enterRooftop();
    else if (dest === "floorplans") enterFloorplans(null);
  });

  document.getElementById("open-tour-btn").addEventListener("click", function () {
    directory.close();
    openTour();
  });

  FLOORPLANS.forEach(function (plan, idx) {
    var item = document.createElement("button");
    item.type = "button";
    item.className = "drawer-item";
    item.innerHTML = '<img src="' + plan.img + '" alt="' + plan.name + '" /><strong>' + plan.name + '</strong><span>' + plan.code + ' · ' + plan.rent + ' · ' + plan.size.split("·")[0].trim() + '</span>';
    item.addEventListener("click", function () {
      drawer.close();
      if (currentScene !== "floorplans") enterFloorplans(idx);
      else if (crateState) crateState.selectFolio(idx);
    });
    drawerGrid.appendChild(item);
  });

  viewAllBtn.addEventListener("click", function () { drawer.showModal(); });
  document.getElementById("close-drawer").addEventListener("click", function () { drawer.close(); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer) drawer.close(); });

  document.getElementById("close-tour").addEventListener("click", function () { tourModal.close(); });
  tourModal.addEventListener("click", function (e) { if (e.target === tourModal) tourModal.close(); });
  tourForm.addEventListener("submit", function (e) {
    e.preventDefault();
    tourConfirm.hidden = false;
  });

  skipBtn.addEventListener("click", function () { if (transitionAbort) transitionAbort(); });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (currentScene === "floorplans" && crateState) crateState.dismiss();
      else if (activeStationId) { clearCaption(); resetCamera(false); }
    }
  });

  var lastMob = isMobile();
  window.addEventListener("resize", function () {
    var nowMob = isMobile();
    if (nowMob !== lastMob) {
      lastMob = nowMob;
      if (currentScene === "exterior") enterExterior();
      else if (currentScene === "lobby") enterLobby();
      else if (currentScene === "penthouse") enterPenthouse();
      else if (currentScene === "rooftop") enterRooftop();
      else if (currentScene === "floorplans") enterFloorplans(null);
    } else {
      computeFrameSize(currentScene);
    }
  });

  function bootFromHash() {
    var h = (location.hash || "").replace("#", "");
    if (h === "lobby") enterLobby();
    else if (h === "penthouse") enterPenthouse();
    else if (h === "rooftop") enterRooftop();
    else if (h === "floorplans") enterFloorplans(null);
    else enterExterior();
  }

  window.addEventListener("hashchange", bootFromHash);
  bootFromHash();
})();
