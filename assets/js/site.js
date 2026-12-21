(() => {
  "use strict";

  const body = document.body;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-header nav");
  const headerBrand = document.querySelector(".site-header .brand");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (headerBrand) {
    headerBrand.textContent = "HONVAX";
    headerBrand.setAttribute("aria-label", "HONVAX home");
  }

  requestAnimationFrame(() => body.classList.add("is-ready"));

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      body.classList.toggle("mobile-nav-open", open);
    });

    nav.addEventListener("click", (event) => {
      if (!event.target.closest("a")) return;
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      body.classList.remove("mobile-nav-open");
    });
  }

  const previewContent = {
    "industries.html": {
      eyebrow: "CORE INDUSTRIES",
      title: "Engineering, industrial and agricultural supply",
      text: "Focused supply categories where China has mature manufacturing capability and importing can make technical and commercial sense.",
      links: [
        ["Power & Energy", "Grid, electrical and renewable-energy supply", "power-energy.html"],
        ["Water & Municipal", "Valves, meters, pumps and water equipment", "water-municipal.html"],
        ["Mining & Industrial", "Wear parts, screening products and industrial components", "mining-industrial.html"],
        ["Infrastructure & Construction", "Selected engineering and architectural materials", "infrastructure-construction.html"],
        ["Agriculture", "Agricultural machinery, irrigation and crop processing", "agriculture.html"]
      ]
    },
    "services.html": {
      eyebrow: "OUR SERVICES",
      title: "Product supply, sourcing and product range development",
      text: "Explore product supply, professional procurement and long-term product range development.",
      links: [
        ["Independent Procurement Services", "Supplier checks, price reviews and ongoing support", "china-procurement-services.html"],
        ["Requirement Review", "RFQs, BOQs, drawings and specifications", "requirement-review.html"],
        ["China Supplier Sourcing", "RFQ-specific manufacturer identification", "china-supplier-sourcing.html"],
        ["Technical & Commercial Comparison", "Compliance, lead time, terms and landed cost", "technical-commercial-comparison.html"],
        ["Supply Execution", "Quality, documentation, export and delivery", "supply-execution.html"]
      ]
    },
    "products-equipment.html": {
      eyebrow: "PRODUCTS & EQUIPMENT",
      title: "Real supply categories",
      text: "Explore selected equipment and engineering supply areas, then send the exact requirement for availability and technical confirmation.",
      links: [
        ["Construction Machinery & Attachments", "New and used equipment, attachments and replacement parts.", "construction-machinery.html"],
        ["Pumps & Water Equipment", "Water supply, borehole, sewage and industrial pumps.", "pumps-water-equipment.html"],
        ["Electrical & Energy Equipment", "Electrical protection, switching, control components and generator packages.", "products-equipment.html#electrical"],
        ["Valves & Flow Control", "Industrial, waterworks and flow control valves.", "valves-flow-control.html"],
        ["Mining & Earthmoving Tyres and Spare Parts", "Tyres, rims and selected mining equipment spare parts, including BELAZ, by part number.", "mining-tyres-parts.html"],
        ["Architectural Materials", "Selected decorative and functional building materials.", "architectural-materials-tents.html"],
        ["Agricultural Machinery & Equipment", "Tractors, implements, planting, harvesting and replacement parts.", "agricultural-machinery.html"],
        ["Prefabricated Buildings & Tent Structures", "Modular accommodation, space capsules, industrial shelters and event structures.", "prefabricated-buildings-tents.html"],
        ["Industrial Production Equipment & Production Lines", "Equipment for local manufacturing, processing and selected resource recovery.", "industrial-production-equipment.html"],
        ["Industrial Components & Spare Parts", "Hydraulic systems, wear parts, screening and mechanical components.", "industrial-components.html"]
      ]
    }
  };

  if (header && nav) {
    const preview = document.createElement("div");
    preview.className = "nav-preview";
    preview.setAttribute("aria-hidden", "true");
    preview.innerHTML = '<div class="wrap nav-preview-inner"></div>';
    header.append(preview);

    const previewInner = preview.querySelector(".nav-preview-inner");
    let closeTimer;

    const closePreview = () => {
      window.clearTimeout(closeTimer);
      header.classList.remove("preview-open");
      preview.setAttribute("aria-hidden", "true");
      nav.querySelectorAll("a.preview-active").forEach((link) => link.classList.remove("preview-active"));
    };

    const openPreview = (link, data) => {
      if (window.matchMedia("(max-width: 780px)").matches) return;
      window.clearTimeout(closeTimer);
      nav.querySelectorAll("a.preview-active").forEach((item) => item.classList.remove("preview-active"));
      link.classList.add("preview-active");
      previewInner.innerHTML = `
        <div class="nav-preview-intro">
          <p>${data.eyebrow}</p>
          <h2>${data.title}</h2>
          <span>${data.text}</span>
        </div>
        <div class="nav-preview-links">
          ${data.links.map(([title, text, href], index) => `
            <a href="${href}">
              <small>${String(index + 1).padStart(2, "0")}</small>
              <strong>${title}</strong>
              <span>${text}</span>
              <b aria-hidden="true">→</b>
            </a>
          `).join("")}
        </div>`;
      preview.setAttribute("aria-hidden", "false");
      header.classList.add("preview-open");
    };

    nav.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href").split("#")[0].split("/").pop();
      const data = previewContent[href];
      if (!data) return;
      link.classList.add("has-preview");
      link.addEventListener("mouseenter", () => openPreview(link, data));
      link.addEventListener("focus", () => openPreview(link, data));
    });

    preview.addEventListener("click", (event) => {
      if (event.target.closest("a")) closePreview();
    });
    header.addEventListener("mouseleave", () => {
      closeTimer = window.setTimeout(closePreview, 120);
    });
    header.addEventListener("mouseenter", () => window.clearTimeout(closeTimer));

    nav.querySelectorAll("a:not(.has-preview)").forEach((link) => {
      link.addEventListener("mouseenter", closePreview);
      link.addEventListener("focus", closePreview);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePreview();
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(max-width: 780px)").matches) closePreview();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const routeName = window.location.pathname.replace(/\/$/, "").split("/").pop() || "index.html";
  const currentPage = routeName.includes(".") ? routeName : `${routeName}.html`;
  const pageContext = {
    "agriculture.html": { section: "Agriculture", parent: "industries.html", parentLabel: "Industries", links: [["Agricultural machinery", "agricultural-machinery.html"], ["Pumps", "pumps-water-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Agriculture#rfq-form"]] },
    "mining-tyres-parts.html": { section: "Mining & Earthmoving Tyres and Spare Parts", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Mining & Industrial", "mining-industrial.html"], ["Product Enquiry", "send-your-rfq.html?product=Mining%20equipment%20spare%20parts#rfq-form"]] },
    "prefabricated-buildings-tents.html": { section: "Prefabricated Buildings & Tent Structures", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Modular buildings", "prefabricated-buildings.html"], ["Tent structures", "tent-structures.html"]] },
    "industrial-components.html": { section: "Industrial Components & Spare Parts", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Hydraulic systems", "hydraulic-systems.html"], ["Engineering parts", "product-catalogue.html#wear-parts"]] },
    "industries.html": { section: "Industries", parent: "industries.html", links: [["Services", "services.html"], ["Products & Equipment", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "power-energy.html": { section: "Power & Energy", parent: "industries.html", parentLabel: "Industries", links: [["Related products", "generators.html"], ["How we work", "services.html#how-we-work"], ["Product Enquiry", "send-your-rfq.html"]] },
    "water-municipal.html": { section: "Water & Municipal", parent: "industries.html", parentLabel: "Industries", links: [["Related products", "infrastructure-supplies.html"], ["How we work", "services.html#how-we-work"], ["Product Enquiry", "send-your-rfq.html"]] },
    "mining-industrial.html": { section: "Mining & Industrial", parent: "industries.html", parentLabel: "Industries", links: [["Used equipment", "used-equipment.html"], ["Product catalogue", "product-catalogue.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "infrastructure-construction.html": { section: "Infrastructure & Construction", parent: "industries.html", parentLabel: "Industries", links: [["Infrastructure supplies", "infrastructure-supplies.html"], ["Product catalogue", "product-catalogue.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "services.html": { section: "Services & Process", parent: "services.html", links: [["Industries", "industries.html"], ["Products & Equipment", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "china-procurement-services.html": { section: "Independent China Procurement Services", parent: "services.html", parentLabel: "Services", links: [["Service Enquiry", "service-enquiry.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "requirement-review.html": { section: "Requirement Review", parent: "services.html", parentLabel: "Services", links: [["Supplier sourcing", "china-supplier-sourcing.html"], ["Complete process", "services.html#how-we-work"], ["Product Enquiry", "send-your-rfq.html"]] },
    "china-supplier-sourcing.html": { section: "China Supplier Sourcing", parent: "services.html", parentLabel: "Services", links: [["Requirement review", "requirement-review.html"], ["Comparison", "technical-commercial-comparison.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "technical-commercial-comparison.html": { section: "Technical & Commercial Comparison", parent: "services.html", parentLabel: "Services", links: [["Supplier sourcing", "china-supplier-sourcing.html"], ["Supply execution", "supply-execution.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "supply-execution.html": { section: "Supply Execution", parent: "services.html", parentLabel: "Services", links: [["Complete process", "services.html#how-we-work"], ["Products & Equipment", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "products-equipment.html": { section: "Products & Equipment", parent: "products-equipment.html", links: [["Used equipment", "used-equipment.html"], ["Product catalogue", "product-catalogue.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "used-equipment.html": { section: "Used Equipment", "parent": "construction-machinery.html", "parentLabel": "Construction Machinery & Attachments", links: [["Mining & Industrial", "mining-industrial.html"], ["All products", "products-equipment.html"], ["Send Your RFQ", "send-your-rfq.html?subject=Used%20equipment%20request"]] },
    "infrastructure-supplies.html": { section: "Infrastructure Supplies", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Infrastructure industry", "infrastructure-construction.html"], ["Water industry", "water-municipal.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "generators.html": { section: "Power & Generators", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Power & Energy", "power-energy.html"], ["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "product-catalogue.html": { section: "Parts & Accessories", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html"]] },
    "pumps-water-equipment.html": { section: "Pumps & Water Equipment", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Water & Municipal", "water-municipal.html"], ["Send Your RFQ", "send-your-rfq.html?subject=Pump%20enquiry"]] },
    "valves-flow-control.html": { section: "Valves & Flow Control", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["All products", "products-equipment.html#valves"], ["Send Your RFQ", "send-your-rfq.html?subject=Valve%20enquiry"]] },
    "architectural-materials-tents.html": { section: "Architectural Materials", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["All products", "products-equipment.html#decorative"], ["Send Your RFQ", "send-your-rfq.html?subject=Architectural%20materials"]] },
    "agricultural-machinery.html": { section: "Agricultural Machinery & Equipment", parent: "products-equipment.html", parentLabel: "Products & Equipment", links: [["Pumps", "pumps-water-equipment.html"], ["Send Your RFQ", "send-your-rfq.html?product=Agricultural%20equipment#rfq-form"]] },
    "tent-structures.html": {"section": "Tent Structures", "parent": "prefabricated-buildings-tents.html", "parentLabel": "Buildings & Tent Structures", "links": [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Tent%20Structures#rfq-form"]]},
    "prefabricated-buildings.html": {"section": "Prefabricated Buildings & Modular Cabins", "parent": "prefabricated-buildings-tents.html", "parentLabel": "Buildings & Tent Structures", "links": [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Prefabricated%20Buildings%20%26%20Modular%20Cabins#rfq-form"]]},
    "construction-machinery.html": {"section": "Construction Machinery & Attachments", "parent": "products-equipment.html", "parentLabel": "Products & Equipment", "links": [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Construction%20Machinery%20%26%20Attachments#rfq-form"]]},
    "industrial-production-equipment.html": {"section": "Industrial Production Equipment & Production Lines", "parent": "products-equipment.html", "parentLabel": "Products & Equipment", "links": [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Industrial%20Production%20Equipment%20%26%20Production%20Lines#rfq-form"]]},
    "hydraulic-systems.html": {"section": "Hydraulic Systems & Components", "parent": "industrial-components.html", "parentLabel": "Industrial Components & Spare Parts", "links": [["All products", "products-equipment.html"], ["Product Enquiry", "send-your-rfq.html?product=Hydraulic%20Systems%20%26%20Components#rfq-form"]]},
    "about.html": { section: "About HONVAX", parent: "about.html", links: [["Industries", "industries.html"], ["How we work", "services.html#how-we-work"], ["Product Enquiry", "send-your-rfq.html"]] },
    "send-your-rfq.html": { section: "Product Enquiry", parent: "send-your-rfq.html", links: [["What we support", "industries.html"], ["Products & Equipment", "products-equipment.html"], ["How we work", "services.html#how-we-work"]] }
  };

  let activeParent = pageContext[currentPage]?.parent || currentPage;
  // Keep the first-level navigation active on nested product detail pages.
  const parentOfParent = pageContext[activeParent]?.parent;
  if (parentOfParent && parentOfParent !== activeParent) activeParent = parentOfParent;
  document.querySelectorAll(".site-header nav a[href]").forEach((link) => {
    const href = link.getAttribute("href").split("#")[0].split("?")[0].split("/").pop();
    const active = href === activeParent;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const contextData = pageContext[currentPage];
  if (header && contextData && currentPage !== "send-your-rfq.html" && !document.querySelector(".page-context")) {
    const context = document.createElement("div");
    context.className = "page-context";
    const parentCrumb = contextData.parentLabel
      ? `<a href="${contextData.parent}">${contextData.parentLabel}</a><span aria-hidden="true">/</span>`
      : "";
    context.innerHTML = `
      <div class="wrap page-context-inner">
        <nav class="page-breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span aria-hidden="true">/</span>${parentCrumb}<strong>${contextData.section}</strong>
        </nav>
        <nav class="page-context-links" aria-label="Related pages">
          ${contextData.links.map(([label, href]) => `<a href="${href}">${label}<span aria-hidden="true">→</span></a>`).join("")}
        </nav>
      </div>`;
    header.insertAdjacentElement("afterend", context);
  }

  document.querySelectorAll("main > section:not(.network-hero)").forEach((section) => {
    if (!section.hasAttribute("data-reveal")) section.setAttribute("data-reveal", "");
  });

  const revealElements = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach((element) => observer.observe(element));
  }

  const form = document.querySelector(".rfq-form");

  if (form) {
    const parameters = new URLSearchParams(window.location.search);
    const requirement = form.elements.namedItem("requirement");
    const sourcePage = form.elements.namedItem("source_page");
    if (requirement && parameters.has("subject") && !requirement.value) {
      requirement.value = parameters.get("subject").slice(0, 500);
    }
    if (sourcePage) {
      try {
        const referringPage = new URL(document.referrer);
        if (referringPage.origin === window.location.origin) sourcePage.value = referringPage.pathname;
      } catch (_) { /* Direct visits have no referring page. */ }
    }
    const attachment = form.elements.namedItem("attachment");
    const validateAttachment = () => {
      if (!attachment) return true;
      const file = attachment.files[0];
      const valid = !file || /\.(pdf|doc|docx|xls|xlsx|csv|jpg|jpeg|png|zip)$/i.test(file.name);
      attachment.setCustomValidity(valid ? "" : "Please choose a supported file format, or email the attachment separately.");
      return valid;
    };
    if (attachment) attachment.addEventListener("change", validateAttachment);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const status = form.querySelector(".form-status");

      if (!button || !status) {
        form.submit();
        return;
      }

      if (button.disabled) return;
      if (!validateAttachment() || !form.reportValidity()) { form.reportValidity(); return; }
      const originalButtonText = button.textContent;
      button.disabled = true;
      form.setAttribute("aria-busy", "true");
      button.textContent = "Submitting…";
      status.textContent = "";

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 30000);
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
          signal: controller.signal
        });
        if (!response.ok) throw new Error("Submission failed");
        const result = await response.json();
        if (result.ok !== true) throw new Error("Submission not confirmed");
        const savedSource = sourcePage ? sourcePage.value : "";
        form.reset();
        if (sourcePage) sourcePage.value = savedSource;
        validateAttachment();
        status.textContent = "Thank you. Your enquiry has been submitted. HONVAX will review the information and contact you about the next step.";
      } catch (error) {
        status.textContent = error.name === "AbortError"
          ? "We could not confirm submission. Your details are still here. Please email info@honvax.com if you need to confirm receipt."
          : "Your enquiry could not be submitted. Your details are still here. Try again, submit without the attachment, or email info@honvax.com.";
      } finally {
        window.clearTimeout(timeout);
        form.removeAttribute("aria-busy");
        button.disabled = false;
        button.textContent = originalButtonText || "Send My Enquiry";
      }
    });
  }
})();
