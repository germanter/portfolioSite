// index.js
document.addEventListener("DOMContentLoaded", () => {

    const parseMarkdown = (text) => {
        let parsed = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        parsed = parsed.replace(/`(.*?)`/g, "<code>$1</code>");
        return parsed;
    };

    const el = (tag, classNames = "", innerHTML = "") => {
        const element = document.createElement(tag);
        if (classNames) element.className = classNames;
        if (innerHTML) element.innerHTML = parseMarkdown(innerHTML);
        return element;
    };

    // Lucide placeholder; swapped for an SVG by drawIcons()
    const icon = (name) => {
        const i = document.createElement("i");
        i.dataset.lucide = name;
        return i;
    };
    // The page still works if the icon CDN is unreachable
    const drawIcons = () => window.lucide && window.lucide.createIcons();

    const linkEl = (link, className, fallbackIcon) => {
        const a = el("a", className);
        a.href = link.url;
        if (!link.url.startsWith("mailto:")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        a.append(icon(link.icon || fallbackIcon), el("span", "", link.label));
        return a;
    };

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox.querySelector("img");
    lightbox.addEventListener("click", () => lightbox.close());
    const openImage = (img) => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.showModal();
    };

    // 1. Build Hero
    const { profile, sections } = portfolioData;
    const headerEl = document.getElementById("header-content");

    const top = el("div", "hero-top");
    top.appendChild(el("p", "title", profile.title));
    const name = el("h1", "name");
    profile.name.split(" ").forEach(word => name.appendChild(el("span", "", word)));
    top.appendChild(name);
    if (profile.avatar) {
        const img = el("img", "avatar");
        img.src = profile.avatar;
        img.alt = profile.name;
        top.appendChild(img);
    }

    const bottom = el("div", "hero-bottom");
    bottom.appendChild(el("blockquote", "about-box", profile.about));
    const linksDiv = el("div", "links-container");
    profile.links.forEach(link => {
        const a = linkEl(link, "btn-link", "link");
        a.appendChild(icon("arrow-up-right"));
        linksDiv.appendChild(a);
    });
    bottom.appendChild(linksDiv);
    headerEl.append(top, bottom);

    // Carousel of every tool named in the skills, one step at a time
    const tools = portfolioData.skills.flatMap(skill => skill.items.split(",").map(t => t.trim()));
    const track = el("div", "ticker-track");
    [...tools, ...tools].forEach(tool => track.appendChild(el("span", "", tool)));
    let index = 0;
    let timer;
    const show = (i, behavior = "smooth") => {
        index = i;
        track.scrollTo({ left: track.children[i].offsetLeft - track.children[0].offsetLeft, behavior });
    };
    // The list is doubled, so jumping by tools.length is invisible
    const step = (direction) => {
        if (direction > 0 && index >= tools.length) show(index - tools.length, "instant");
        if (direction < 0 && index <= 0) show(index + tools.length, "instant");
        requestAnimationFrame(() => show(index + direction));
    };
    const control = (name, label, onClick) => {
        const button = el("button", "ticker-btn");
        button.type = "button";
        button.setAttribute("aria-label", label);
        button.appendChild(icon(name));
        button.addEventListener("click", onClick);
        return button;
    };
    const pause = control("pause", "Pause carousel", () => {
        if (timer) {
            timer = clearInterval(timer);
        } else {
            timer = setInterval(() => step(1), 1800);
        }
        pause.replaceChildren(icon(timer ? "pause" : "play"));
        pause.setAttribute("aria-label", timer ? "Pause carousel" : "Play carousel");
        drawIcons();
    });
    timer = setInterval(() => step(1), 1800);
    document.getElementById("ticker").append(
        control("chevron-left", "Previous", () => step(-1)),
        track,
        control("chevron-right", "Next", () => step(1)),
        pause
    );

    // 2. Section renderers: one per "type" used in config.js
    const buildSkills = (items) => {
        const ul = el("ul", "skills-list");
        items.forEach(skill => {
            const li = el("li", "skill-card reveal");
            const text = el("div", "skill-text");
            const heading = el("h3", "skill-category");
            if (skill.icon) heading.appendChild(icon(skill.icon));
            heading.appendChild(el("span", "", skill.category));
            text.append(heading, el("p", "skill-items", skill.items));
            li.appendChild(text);

            if (skill.icons && skill.icons.length > 0) {
                const iconDiv = el("div", "skill-icons");
                skill.icons.forEach(src => {
                    const img = el("img", "skill-icon-img");
                    img.src = src;
                    img.alt = "";
                    img.loading = "lazy";
                    iconDiv.appendChild(img);
                });
                li.appendChild(iconDiv);
            }
            ul.appendChild(li);
        });
        return [ul];
    };

    const buildCards = (items) => items.map((item, position) => {
        const card = el("article", "card reveal");
        card.appendChild(el("span", "card-number", String(position + 1).padStart(2, "0")));
        // The big number replaces any "1. " typed into the title
        card.appendChild(el("h3", "card-title", item.title.replace(/^\d+\.\s*/, "")));
        if (item.subtitle) card.appendChild(el("p", "card-subtitle", item.subtitle));

        if (item.links && item.links.length > 0) {
            const cardLinks = el("div", "card-links");
            item.links.forEach(link => {
                const fallback = /github\.com/.test(link.url) ? "github" : "external-link";
                cardLinks.appendChild(linkEl(link, "card-link", fallback));
            });
            card.appendChild(cardLinks);
        }

        (item.paragraphs || []).forEach(p => card.appendChild(el("p", "card-text", p)));

        if (item.bullets && item.bullets.length > 0) {
            const ul = el("ul", "card-bullets");
            item.bullets.forEach(bullet => ul.appendChild(el("li", bullet.startsWith("**") ? "lead" : "", bullet)));
            card.appendChild(ul);
        }

        if (item.images && item.images.length > 0) {
            // Screenshots stack like a deck: full width, one below another
            const deck = el("div", "deck");
            item.images.forEach((imgData, index) => {
                // Accepts "assets/pic.jpg" or { src: "", alt: "" }
                const data = typeof imgData === "string" ? { src: imgData } : imgData;
                const shot = el("button", "shot");
                shot.type = "button";
                shot.style.setProperty("--i", index);
                const bar = el("span", "shot-bar");
                bar.append(el("span", "", `${index + 1} / ${item.images.length}`), icon("maximize-2"));
                const img = el("img", "shot-img");
                img.src = data.src;
                img.alt = data.alt || `${item.title} screenshot ${index + 1}`;
                img.loading = "lazy";
                shot.append(bar, img);
                shot.addEventListener("click", () => openImage(img));
                deck.appendChild(shot);
            });
            card.appendChild(deck);
        }
        return card;
    });

    const renderers = { skills: buildSkills, cards: buildCards };

    // 3. Build Sections + Navigation
    const sectionsEl = document.getElementById("sections");
    const nav = document.getElementById("nav-links");
    const navById = {};

    sections.forEach(section => {
        const sectionEl = el("section");
        sectionEl.id = section.id;
        sectionEl.className = `section section-${section.type} section-${section.id}`;
        const heading = el("h2", "section-title");
        heading.append(icon(section.icon), el("span", "", section.title));
        sectionEl.appendChild(heading);
        sectionEl.append(...renderers[section.type](portfolioData[section.id]));
        sectionsEl.appendChild(sectionEl);

        const a = el("a", "nav-link");
        a.href = `#${section.id}`;
        a.append(icon(section.icon), el("span", "", section.navLabel || section.title));
        nav.appendChild(a);
        navById[section.id] = a;
    });

    // 4. Theme toggle
    const toggle = document.getElementById("theme-toggle");
    toggle.append(icon("sun"), icon("moon"));
    toggle.addEventListener("click", () => {
        const box = toggle.getBoundingClientRect();
        window.toggleTheme(box.x + box.width / 2, box.y + box.height / 2);
    });

    // Spotlight that follows the pointer across cards
    document.addEventListener("pointermove", event => {
        const card = event.target.closest(".card, .skill-card");
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
    });

    // 5. Scroll behaviour: active nav item + back to top
    const toTop = document.getElementById("to-top");
    toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

    const onScroll = () => {
        const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
        let current = "";
        sections.forEach(({ id }) => {
            if (document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
        });
        if (atBottom) current = sections[sections.length - 1].id;
        Object.entries(navById).forEach(([id, a]) => a.classList.toggle("active", id === current));
        toTop.classList.toggle("visible", window.scrollY > 600);
        const room = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--progress", room > 0 ? window.scrollY / room : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 6. Fade cards in as they scroll into view
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove("pending");
            observer.unobserve(entry.target);
        }), { rootMargin: "0px 0px -40px 0px" });
        document.querySelectorAll(".reveal").forEach(node => {
            node.classList.add("pending");
            observer.observe(node);
        });
    }

    drawIcons();

    // Content is built after load, so re-apply a #section link
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
